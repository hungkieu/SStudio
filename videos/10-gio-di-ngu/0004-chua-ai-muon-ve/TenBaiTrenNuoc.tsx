// Tên bài nằm trên mặt nước: vẽ chữ ra canvas 2D làm texture, shader WebGL bẻ cong theo sóng dài và làm loang khi tan.
// Hình chỉ phụ thuộc số khung, nên Studio và bản render giống nhau. Nền là tranh mặt nước (assets/lop/nuoc-ten.jpg), gợn nhẹ cùng sóng.
import "./font";
import { useLayoutEffect, useRef, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import nenNuoc from "./assets/lop/nuoc-ten.jpg";
import { napAnh, taoShader } from "./webgl";

const TEN = "Chưa ai muốn về";
const HAN = "那夜，谁也不愿归";
const F_TEN = "700 225px Charm";
const F_HAN = '82px "Ma Shan Zheng"';

// t: giây; tan.x, tan.y: giây chữ bắt đầu tan và tan hết
const FS = `uniform vec2 tan2;
float w(vec2 p){return n(p*vec2(2.,9.)+vec2(t*.12,t*.3))*.65+n(p*vec2(3.5,19.)+vec2(-t*.16,t*.42)+7.)*.35;}
void main(){
vec2 a=vec2(u.x*1.776,u.y);
float br=smoothstep(tan2.x,tan2.y,t);
float w0=w(a),q=n(a*vec2(1.3,2.2)+vec2(t*.09,-t*.07)),q2=n(a*vec2(2.1,3.)+vec2(-t*.08,t*.1)+31.);
// vòng sóng lan từ giữa, đi trước lúc chữ tan
vec2 c=a-vec2(.888,.5);c.y*=2.3;float r=length(c),ts=max(t-tan2.x+.4,0.),ring=sin((r-ts*.36)*30.)*exp(-abs(r-ts*.36)*6.)*smoothstep(0.,.5,ts)*exp(-ts*.3);
vec2 d=vec2(sin(a.y*30.+t*1.25+q*6.)*.0034+sin(a.y*58.-t*1.7+q2*7.)*.0013,sin(a.x*6.5+t*.85+q*2.)*.0042+sin(a.x*13.-t*1.1)*.0012);
d*=1.+br*3.2;d.y+=ring*.012;
float m=0.;for(int i=0;i<28;i++){float k=float(i),o=sqrt((k+.5)/28.),g=k*2.39996;m+=texture2D(x0,u+d+vec2(cos(g)*.5,sin(g))*o*(.0008+br*br*.05),br*br*5.).r;}m/=28.;
m=smoothstep(.04,mix(.8,1.1,br),m)*(1.-smoothstep(.55,1.,br));
vec3 col=texture2D(x1,(u-.5)*.985+.5+d*.9).rgb;
float g=smoothstep(.56,.86,w0+ring*.14),s=smoothstep(.44,.16,w0-ring*.14);
col*=1.-s*vec3(.07,.062,.055);
col=mix(col,vec3(.115,.13,.135),m*.92);
col=mix(col,vec3(.985,.93,.85),g*(.4-.22*m));
col+=(h(gl_FragCoord.xy)-.5)*.018;
gl_FragColor=vec4(col,1.);}`;

const veChu = (width: number, height: number) => {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, width, height);
  g.fillStyle = "#fff";
  // Căn khối hai dòng vào giữa khung theo nét chữ thật, không theo hộp dòng
  const dong = [
    { chu: TEN, font: F_TEN, cach: "0px" },
    { chu: HAN, font: F_HAN, cach: "20px" },
  ].map((d) => {
    g.font = d.font;
    g.letterSpacing = d.cach;
    return { ...d, do: g.measureText(d.chu) };
  });
  const cao = (m: TextMetrics) =>
    m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const GAP = 64;
  let y = (height - dong.reduce((s, d) => s + cao(d.do), GAP)) / 2;
  for (const { chu, font, cach, do: m } of dong) {
    g.font = font;
    g.letterSpacing = cach;
    g.fillText(
      chu,
      (width - m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / 2,
      y + m.actualBoundingBoxAscent,
    );
    y += cao(m) + GAP;
  }
  return c;
};

/** Tên bài hiện sẵn từ khung đầu, tan vào nước từ giây `tanTu` đến `tanDen`. Sau đó chỉ còn mặt nước. */
export const TenBaiTrenNuoc: React.FC<{ tanTu: number; tanDen: number }> = ({
  tanTu,
  tanDen,
}) => {
  const { fps, width, height } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const ref = useRef<HTMLCanvasElement>(null);
  const ve = useRef<ReturnType<typeof taoShader> | null>(null);
  const [cho] = useState(() => delayRender("Nạp font tên bài và WebGL"));
  const [xong, setXong] = useState(false);

  useLayoutEffect(() => {
    Promise.all([
      document.fonts.load(F_TEN, TEN),
      document.fonts.load(F_HAN, HAN),
      napAnh(nenNuoc),
    ])
      .then(([ten, han, nen]) => {
        if (!ten.length || !han.length) throw new Error("Thiếu font tên bài");
        if (!ref.current) return;
        ve.current = taoShader(ref.current, FS, [veChu(width, height), nen]);
        setXong(true);
      })
      .catch(cancelRender);
  }, [width, height]);

  useLayoutEffect(() => {
    if (!xong) return;
    ve.current?.({ t, tan2: [tanTu, tanDen] });
    continueRender(cho);
  }, [xong, t, tanTu, tanDen, cho]);

  return <canvas ref={ref} width={width} height={height} />;
};
