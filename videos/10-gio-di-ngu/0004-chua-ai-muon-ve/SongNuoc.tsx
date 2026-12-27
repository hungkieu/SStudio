// Lớp sóng nước phủ trên cảnh, dưới lời: vân sáng tối trôi chậm, dày dần về phía người xem như mặt sông.
// Hòa kiểu overlay nên dùng chung cho cảnh ngày và đêm. Độ đậm theo từng cảnh: `song` trong canh.ts.
import { useLayoutEffect, useRef, useState } from "react";
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  useVideoConfig,
} from "remotion";
import { CANH } from "./canh";
import { doan, useGiay } from "./gio";
import { taoShader } from "./webgl";

const DAM = 0.55; // độ đậm chung, chỉnh ở đây
const FS = `uniform float dam;uniform float chan;
float van(vec2 p){return 1.-abs(2.*n(p)-1.);}
void main(){
float y=1.-u.y,sau=max(y-chan,0.); // sau: từ chân trời xuống
float s=.42/(sau+.13);              // xa thì vân nhỏ và dẹt
vec2 p=vec2((u.x-.5)*1.776*s*2.2,log(sau+.05)*7.);
vec2 k=vec2(n(p*.7+vec2(t*.10,-t*.16)),n(p*.7+vec2(-t*.09,t*.12)+9.));
float a=van(p*vec2(1.,1.7)+k*1.7+vec2(t*.12,-t*.34)),b=van(p*vec2(1.7,2.9)-k*1.3+vec2(-t*.16,-t*.46)+5.);
float sang=pow(a,5.)*.75+pow(a*b,5.)*1.1,toi=pow(1.-a,2.)*.5;
float mat=smoothstep(.02,.2,sau)*(.55+.45*n(p*.35+t*.05));
vec2 al=vec2(sang,toi)*dam*mat;
float A=clamp(al.x+al.y,0.,1.);
gl_FragColor=vec4(vec3(1.,.97,.9)*min(al.x,A),A);}`;

/** Độ đậm và chân trời của lớp sóng tại giây t, chuyển dần giữa hai cảnh. */
const taiGiay = (t: number, tu: number) => {
  const i = CANH.filter((c) => c.tu <= t).length - 1;
  const lay = (j: number) =>
    j < 0 ? [1, 0.6] : [CANH[j].song ?? 1, CANH[j].chan ?? 0.6];
  const [a, b] = [lay(i - 1), lay(i)];
  const q = i < 0 ? 1 : doan(t, CANH[i].tu - 0.1, CANH[i].tu + 0.6);
  // chân trời đổi ngay cho khỏi trượt, độ đậm thì chuyển dần
  return {
    dam: (a[0] + (b[0] - a[0]) * q) * doan(t, tu, tu + 3) * DAM,
    chan: b[1],
  };
};

export const SongNuoc: React.FC<{ tu: number }> = ({ tu }) => {
  const { width, height } = useVideoConfig();
  const t = useGiay();
  const ref = useRef<HTMLCanvasElement>(null);
  const ve = useRef<ReturnType<typeof taoShader> | null>(null);
  const [cho] = useState(() => delayRender("Lớp sóng nước"));
  useLayoutEffect(() => {
    try {
      ve.current ??= taoShader(ref.current!, FS, []);
      ve.current({ t, ...taiGiay(t, tu) });
      continueRender(cho);
    } catch (e) {
      cancelRender(e);
    }
  }, [t, tu, cho]);
  return (
    <AbsoluteFill style={{ mixBlendMode: "overlay" }}>
      <canvas ref={ref} width={width} height={height} />
    </AbsoluteFill>
  );
};
