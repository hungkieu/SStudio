// Hiệu ứng lực vẽ bằng shader trên card đồ họa: ánh sáng, khói lửa, sét, có khối như làm bằng phần mềm 3D (mẫu 4-3264, 3-2608, 3-5632).
// Nền trong suốt, đặt chồng lên người 2D. Tọa độ theo khung 1920×1080. Dùng: LuongLuc, SongXungKich (HanhDong.tsx: TungChuong, DauKhi), VongSet (RaMat).
// Xuất nhớ có WebGL: remotion.config.ts đã đặt "angle".
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NoBlending } from "three";
import { FPS } from "./canh";

type Diem = [number, number];
// [rìa tối, thân sáng]; lõi luôn ngả trắng
const MAU = { vang: [[1, 0.33, 0.03], [1, 0.78, 0.14]], do: [[0.85, 0.04, 0.05], [1, 0.36, 0.2]], tim: [[0.42, 0.08, 0.95], [0.82, 0.5, 1]], xanh: [[0.05, 0.3, 1], [0.35, 0.82, 1]], luc: [[0.04, 0.55, 0.2], [0.55, 1, 0.45]] } as const;
export type MauLuc = keyof typeof MAU;

const VERT = "varying vec2 P;void main(){P=(position.xy*vec2(1.,-1.)+.5)*vec2(1920.,1080.);gl_Position=vec4(position.xy*2.0,0.0,1.0);}";
const CHUNG = `
precision highp float;
varying vec2 P; uniform float t; uniform vec3 m1, m2;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float gan(vec2 p){float s=0.,a=.55;for(int i=0;i<4;i++){s+=a*pow(1.-abs(2.*n(p)-1.),3.);p=p*2.1+7.;a*=.5;}return s;}
void ra(float e,float duc){ // e: độ sáng, 0 là trong suốt, 2 là trắng; duc: che kín phía sau, 0..1
  vec3 c=mix(m1*smoothstep(0.,.5,e),m2,smoothstep(.35,1.05,e)); c=mix(c,vec3(1.,.99,.95),smoothstep(1.,1.9,e));
  gl_FragColor=vec4(c,max(duc,smoothstep(.05,.95,e)*.94));
}
`;
const Shader: React.FC<{ ve: string; mau: MauLuc; so: Record<string, number | Diem> }> = ({ ve, mau, so }) => {
  const t = useCurrentFrame() / FPS;
  // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ tạo một lần, giá trị mỗi khung gán ở dưới
  const dau = useMemo(() => Object.fromEntries(["t", "m1", "m2", ...Object.keys(so)].map((k) => [k, { value: 0 as unknown }])), []);
  const gan = Object.fromEntries(Object.entries({ ...so, t, m1: MAU[mau][0], m2: MAU[mau][1] }).map(([k, v]) => [`uniforms-${k}-value`, v]));
  return (
    <AbsoluteFill>
      <ThreeCanvas width={1920} height={1080} linear flat gl={{ antialias: false }}>
        <mesh frustumCulled={false}>
          <planeGeometry args={[1, 1]} />
          <shaderMaterial vertexShader={VERT} fragmentShader={CHUNG + ve} uniforms={dau} blending={NoBlending} depthTest={false} {...gan} />
        </mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

const LUONG = `
uniform vec2 A,B; uniform float tu,di,mo,day,cau,goc;
void main(){
  vec2 p=P; float e=0.;
  // quả cầu ở tay: mặt cong, lửa cuộn, vân điện, rìa cháy lởm chởm
  float k0=max(1.,cau*(.15+.85*tu)*(1.+.05*sin(t*31.))); vec2 q=(p-A)/k0; float r=length(q);
  r+=(fbm(q/max(r,.001)*3.5+vec2(t*2.,-t*3.))-.5)*.16*r; float z=sqrt(max(0.,1.-r*r));
  vec2 m=q/(.45+z)*1.7, y=vec2(fbm(m+vec2(t*2.2,0.)),fbm(m+vec2(4.7,-t*2.6))); float lua=fbm(m*1.3+y*2.6);
  if(r<1.) e+=.12+2.7*lua*lua+gan(m+y)*.65+pow(1.-z,3.)*.8;
  e=(e+.55*exp(-max(0.,r-1.)*2.6))*smoothstep(0.,.25,tu)*step(1.,cau);
  // luồng: khói lửa cuộn, rìa rách, lõi trắng, càng xa càng phình
  vec2 d=normalize(B-A), o=p-A; float L=length(B-A), u=dot(o,d), v=dot(o,vec2(-d.y,d.x));
  float w=day*mix(goc,1.,pow(clamp(u/L,0.,1.),1.3)), k=v/w;
  vec2 g=vec2(u/(day*2.6)-t*5.5,k*.9);
  vec2 x=vec2(fbm(g+vec2(0.,t)),fbm(g+5.2)); float f=fbm(g*1.4+x*2.2-vec2(t*2.,0.));
  float bien=1.-smoothstep(.15,.95,abs(k+(x.y-.5)*.7)*.75+(.5-f)*1.5);
  float mui=smoothstep(-10.,40.,u)*(1.-smoothstep(L*di-day*1.4,L*di+day*.3,u+(f-.5)*day*1.6+abs(k)*day*.5));
  float loi=exp(-pow((k+(x.x-.5)*.5)*3.4,2.));
  e+=mui*step(.001,di)*(bien*(.28+1.5*f*f+.75*gan(vec2(u/(day*3.)-t*8.,k*1.6+x.x)))+loi*1.1);
  ra(e*mo,smoothstep(1.,.93,r)*smoothstep(.1,.4,tu)*step(1.,cau)*mo);
}`;
/** Luồng chưởng lực từ tay a tới chỗ chạm b. tu: cầu lực tụ ở tay, di: luồng phóng tới đâu, mo: cả lớp hiện (đều 0..1). day: bề dày ở đầu xa, goc: bề dày ở tay so với đầu xa (nhỏ thì như lao về phía ống kính), cau: bán kính quả cầu, px, 0 là không vẽ (tay ở ngoài khung). */
export const LuongLuc: React.FC<{ a: Diem; b: Diem; tu: number; di: number; mo?: number; mau?: MauLuc; day?: number; goc?: number; cau?: number }> = ({ a, b, tu, di, mo = 1, mau = "vang", day = 160, goc = 0.42, cau = 85 }) =>
  tu <= 0 || mo <= 0 ? null : <Shader ve={LUONG} mau={mau} so={{ A: a, B: b, tu, di, mo, day, goc, cau }} />;

const SONG = `
uniform vec2 C; uniform float s,to,dat;
void main(){
  vec2 p=P, c=(p-C)/to; float l=length(c), g=atan(c.y,c.x), e=0.;
  // cụm khói lửa bung ra
  float R=90.+330.*(1.-exp(-s*6.)); vec2 q=c/R; float f=fbm(q*2.6+fbm(q*3.+s*1.5)*1.5);
  e+=exp(-s*3.4)*(1.-smoothstep(.35,1.,l/R+(.5-f)*1.5))*(.45+2.4*f*f+1.3*exp(-l/(R*.35)));
  // vỏ cầu phồng: rìa sáng, vân trên mặt cong
  float K=80.+640.*(1.-exp(-s*3.4)), a=l/K, z=sqrt(max(0.,1.-a*a)), m=exp(-s*2.7);
  if(a<1.) e+=m*(pow(1.-z,3.)*2.*(.35+gan(c/K/(.4+z)*2.2+t))+.3*gan(c/K/(.4+z)*3.)*(1.-z));
  else e+=m*exp(-(a-1.)*16.);
  // vài tia ngắn, chỉ lúc mới chạm
  e+=exp(-s*8.)*min(1.1,7.*pow(n(vec2(cos(g),sin(g))*13.+3.),4.))*exp(-l/170.);
  // sóng sát đất
  if(dat>0.) for(int i=0;i<2;i++){float y=s-float(i)*.15; if(y>0.){
    vec2 o=(p-vec2(C.x,dat))/vec2(to,.24*to); float d=length(o)-1250.*(1.-exp(-y*2.3)), v=fbm(normalize(o)*5.+vec2(0.,t*2.));
    e+=exp(-y*2.8)*(1.5*exp(-abs(d+(v-.5)*50.)/24.)+1.1*step(d,0.)*exp(d/190.)*v);}}
  // tàn lửa
  for(int i=0;i<44;i++){float j=float(i),b=h(vec2(j,3.))*6.283,w=170.+640.*h(vec2(j,9.));
    vec2 d=vec2(cos(b),sin(b)*.8),o=c-d*w*(1.-exp(-s*2.8))-vec2(0.,280.*s*s); float al=dot(o,d),pe=dot(o,vec2(-d.y,d.x)),D=5.+30.*exp(-s*3.5);
    e+=1.7*exp(-pe*pe/10.-al*al/(D*D))*(1.-smoothstep(.45,1.2,s));}
  ra(e,0.);
}`;
/** Sóng xung kích tại (x, y). s: số giây từ lúc chạm, tự tắt sau khoảng 1,6 giây. dat: y mặt đất để có vòng sóng lan, bỏ trống là nổ giữa trời. */
export const SongXungKich: React.FC<{ x: number; y: number; s: number; dat?: number; to?: number; mau?: MauLuc }> = ({ x, y, s, dat = 0, to = 1, mau = "vang" }) =>
  s < 0 || s > 1.7 ? null : <Shader ve={SONG} mau={mau} so={{ C: [x, y], s, dat, to }} />;

const SET = `
uniform vec2 C; uniform float r0,mo;
void main(){
  vec2 c=(P-C)/r0; float l=length(c), e=0.; vec2 d=c/max(l,.001); float nac=floor(t*12.);
  for(int i=0;i<6;i++){float j=float(i);
    vec2 g=d*(1.6+j*.35)+vec2(j*7.3,t*.35+j);
    float lech=(fbm(g)-.47)*(.34+.06*j)+(n(d*13.+vec2(j*3.,nac*1.7))-.5)*.055+(n(d*34.+vec2(nac,j))-.5)*.028;
    float x=abs(l-1.-lech), co=i<3?1.:smoothstep(.5,.66,n(d*2.1+vec2(j*5.,floor(t*5.+j)*2.3))); // ba sợi khép kín, ba sợi đứt quãng
    float day=.004+.007*n(d*5.+j+t);
    e+=co*(1.5*smoothstep(day*1.8,day*.4,x)+.2*exp(-x*26.)+.09*exp(-x*7.));
    // nhánh chĩa ra ngoài
    float b=(j+n(vec2(j,floor(t*6.)))*.8)*1.047, gg=mod(atan(c.y,c.x)-b+3.1416,6.2832)-3.1416, k=(l-1.)/.42;
    if(k>0.&&k<1.) e+=1.2*smoothstep(.016,.003,abs(gg+(n(vec2(k*7.,j+nac))-.5)*.22))*(1.-k)*step(.35,h(vec2(j,floor(t*8.))));
  }
  ra(e*mo*(.82+.18*h(vec2(nac,2.))),0.);
}`;
/** Vòng sét bán kính r quanh (x, y), đặt trước người trong code để nằm sau lưng. mo: 0..1. */
export const VongSet: React.FC<{ x: number; y: number; r: number; mo?: number; mau?: MauLuc }> = ({ x, y, r, mo = 1, mau = "xanh" }) =>
  mo <= 0 ? null : <Shader ve={SET} mau={mau} so={{ C: [x, y], r0: r, mo }} />;
