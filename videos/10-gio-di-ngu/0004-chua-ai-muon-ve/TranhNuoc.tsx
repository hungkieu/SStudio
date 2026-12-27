// Tranh có mặt nước, phần dưới `chan` (0..1 từ trên xuống) gợn thật. Với bóng trăng: vo = 0 trăng tròn gợn nhẹ, vo = 1 trăng vỡ thành các vệt. Vòng sóng lan từ chỗ mái chèo chạm.
import { useLayoutEffect, useRef, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  useVideoConfig,
} from "remotion";
import { useGiay } from "./gio";
import { napAnh, taoShader } from "./webgl";

const FS = `uniform float vo;uniform float cham;uniform vec2 diem;uniform float chan;
void main(){
vec2 a=vec2(u.x*1.776,u.y);
float k=n(a*vec2(1.4,3.)+vec2(t*.2,-t*.15));
vec2 d=vec2(sin(a.y*70.+t*1.6+k*7.)*.0016,sin(a.x*9.+t*.9+k*3.)*.0012);
float sau=1.-smoothstep(1.-chan-.2,1.-chan,u.y);if(chan>0.)d*=(1.+sau*2.6)*mix(.15,1.,smoothstep(.12,.34,u.x)); // góc trái có bụi lau, gợn mạnh thì lau cong theo
// vỡ: các dải ngang trượt lệch nhau, xen khoảng nước tối
float dai=n(vec2(a.x*1.3+t*.25,a.y*21.-t*1.1)),manh=n(vec2(a.x*4.-t*.5,a.y*46.+t*1.7));
d+=vo*vec2((dai-.5)*.34+(manh-.5)*.12,(n(vec2(a.x*3.2+t*.3,a.y*10.+t*.8))-.5)*.2);
vec2 c=a-diem*vec2(1.776,1.);c.y*=1.7;float r=length(c),s=max(t-cham,0.);
float song=sin((r-s*.45)*38.)*exp(-abs(r-s*.45)*5.)*step(cham,t)*exp(-s*.55);
d+=normalize(c+1e-4)*song*.03;d*=sau;
vec3 col=texture2D(x0,u+d,-.4+vo*1.6).rgb;
col*=1.+song*.35;
gl_FragColor=vec4(col,1.);}`;

export const TranhNuoc: React.FC<{
  src: string;
  vo: number;
  cham: number;
  diem?: readonly [number, number];
  chan?: number;
}> = ({ src, vo, cham, diem = [0.4, 0.45], chan = -1 }) => {
  const { width, height } = useVideoConfig();
  const t = useGiay();
  const khung = useRef<HTMLDivElement>(null);
  const [ve, setVe] = useState<ReturnType<typeof taoShader> | null>(null);
  const [cho] = useState(() => delayRender("Nạp tranh nước"));
  // Mỗi lần chạy tạo canvas mới rồi trả ngữ cảnh WebGL khi dọn (trình duyệt chỉ giữ khoảng 16 cái).
  // Không dùng lại canvas cũ: ngữ cảnh đã trả thì canvas đó hỏng hẳn, Studio chạy lại hiệu ứng là báo lỗi shader.
  useLayoutEffect(() => {
    const cv = document.createElement("canvas");
    cv.width = width;
    cv.height = height;
    khung.current!.append(cv);
    let huy = false;
    napAnh(src)
      .then((a) => {
        if (huy) return continueRender(cho);
        const f = taoShader(cv, FS, [a]);
        setVe(() => f);
      })
      .catch(cancelRender);
    return () => {
      huy = true;
      cv.getContext("webgl2")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext();
      cv.remove();
    };
  }, [src, width, height, cho]);
  useLayoutEffect(() => {
    if (!ve) return;
    ve({ t, vo, cham, diem, chan });
    continueRender(cho);
  }, [ve, t, vo, cham, diem, chan, cho]);
  return <div ref={khung} style={{ width, height }} />;
};
