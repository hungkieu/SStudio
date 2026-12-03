// Bộ dựng cảnh Hoá dùng chung (kênh 10-gio-di-ngu, từ tập 0001): màu hạt, khung nhịp, khối chữ, mô hình nguyên tử 3D, cân hai đĩa.
// Bố cục: khung flex + gap cố định, absolute chỉ cho lớp nền phủ cả khung. Chuyển động bằng transform.
// Màu quy ước: proton đỏ, neutron xám, electron xanh, nhấn vàng. Nền, chữ lấy từ shared/shots/chung.
// Mô hình nguyên tử chỉ minh hoạ, không theo tỉ lệ: cảnh có Atom bật Frame note (hiện dòng ghi chú).
import { ThreeCanvas } from "@remotion/three";
import { AdditiveBlending, BackSide } from "three";
import { useContext, type CSSProperties, type FC, type ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { BeatCtx } from "./beatVideo";
import { dur, ease, useTween } from "./motion";
import { mau } from "./shots/chung";

export const C = {
  p: mau.down,
  n: "#9aa3b2", // ponytail: xám neutron riêng của video, mau chung chưa có xám sáng
  e: mau.series[1],
  hi: mau.series[0],
  ink: mau.ink,
  bg: mau.bg,
  line: mau.muted,
  card: `color-mix(in srgb, ${mau.ink} 6%, ${mau.bg})`,
};
export const FONT = "Inter, system-ui, sans-serif";

// ── Thời điểm câu trong nhịp ─────────────────────────────
// cue(i, frac): giây (tính từ đầu nhịp) câu i của cụm bắt đầu được đọc; frac 0–1 = mốc ước trong câu (theo độ dài câu). len: độ dài nhịp (giây).
export const useCue = () => {
  const { lines, at } = useContext(BeatCtx);
  const { fps } = useVideoConfig();
  return (i: number, frac = 0) => {
    const l = lines.find((x) => x.i === i);
    return Math.max(0, (l ? l.start + frac * l.dur : 0) - at / fps);
  };
};
export const useLen = () => {
  const { len } = useContext(BeatCtx);
  return len / useVideoConfig().fps;
};

// Hiện dần + trượt lên từ giây `at` (ease.out, dur.base).
export const useIn = () => {
  const k = useTween();
  return (at: number, dy = 24): CSSProperties => {
    const v = k(at, at + dur.base);
    return { opacity: v, transform: `translateY(${(1 - v) * dy}px)` };
  };
};

// ── Khối chữ dùng chung ─────────────────────────────────
export const txt = (size: number, color = C.ink, weight = 700): CSSProperties => ({
  fontFamily: FONT,
  fontSize: size,
  fontWeight: weight,
  lineHeight: 1.2,
  color,
  whiteSpace: "nowrap",
});

// Khung nhịp: hàng nhãn phần (trên), thân flex 1, ghi chú tỉ lệ (dưới, khi có mô hình).
// drift: camera đẩy chậm 3% suốt nhịp, để nhịp không đứng yên (tập 2).
export const Frame: FC<{ tag?: string; note?: boolean; drift?: boolean; children: ReactNode; style?: CSSProperties }> = ({ tag, note, drift, children, style }) => {
  const show = useIn();
  const k = useTween();
  const len = useLen();
  const z = drift ? k(0, len, 1, 1.03, ease.inOut) : 1;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, height: "100%", padding: "56px 120px 40px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", height: 48, gap: 16 }}>{tag ? <Pill style={show(0)}>{tag}</Pill> : null}</div>
        <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", gap: 64, transform: `scale(${z})`, ...style }}>{children}</div>
        <div style={{ height: 32, ...txt(26, C.ink, 400), opacity: note ? 0.5 : 0 }}>Mô hình minh hoạ, không theo tỉ lệ</div>
      </div>
    </AbsoluteFill>
  );
};

export const Pill: FC<{ children: ReactNode; style?: CSSProperties; color?: string }> = ({ children, style, color = C.hi }) => (
  <div style={{ display: "flex", alignItems: "center", padding: "0 22px", borderRadius: 24, border: `2px solid ${color}`, ...txt(28, color, 600), ...style }}>
    {children}
  </div>
);

export const Card: FC<{ children: ReactNode; style?: CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 20,
      padding: "36px 44px",
      borderRadius: 28,
      background: C.card,
      border: `2px solid ${C.line}`,
      ...style,
    }}
  >
    {children}
  </div>
);

// Dòng có chấm màu đứng trước (chú thích).
export const Key: FC<{ color: string; children: ReactNode; style?: CSSProperties; size?: number }> = ({ color, children, style, size = 48 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20, ...style }}>
    <div style={{ width: size * 0.5, height: size * 0.5, borderRadius: "50%", background: color, flex: "none" }} />
    <div style={txt(size)}>{children}</div>
  </div>
);

// Công thức đóng khung, nảy nhẹ khi hiện.
export const Formula: FC<{ at: number; children: ReactNode; sub?: string; size?: number }> = ({ at, children, sub, size = 120 }) => {
  const k = useTween();
  const v = k(at, at + dur.slow, 0, 1, ease.pop);
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, opacity: Math.min(1, v * 2), transform: `scale(${0.85 + 0.15 * v})` }}
    >
      <div style={{ padding: "28px 64px", borderRadius: 32, border: `4px solid ${C.hi}`, ...txt(size) }}>{children}</div>
      {sub ? <div style={txt(44, C.ink, 400)}>{sub}</div> : null}
    </div>
  );
};

// Hạt dạng quả cầu vẽ bằng CSS (bảng, cân), cùng màu với mô hình 3D.
export const Ball: FC<{ color: string; size: number; style?: CSSProperties }> = ({ color, size, style }) => (
  <div
    style={{
      width: size,
      height: size,
      flex: "none",
      borderRadius: "50%",
      background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${color} 40%, white), ${color} 55%, color-mix(in srgb, ${color} 55%, black))`,
      ...style,
    }}
  />
);

// ── Mô hình nguyên tử 3D (three.js) ─────────────────────
// Hạt nhân: các lớp cầu đồng tâm (1, 12, 30 hạt), proton và neutron xen nhau. Vỏ: lớp electron 2, 8, 8 trên các vòng nghiêng nhạt.
type V3 = [number, number, number];
const SHELL = [1, 12, 30, 60];
const pack = (N: number): V3[] => {
  const out: V3[] = [];
  for (let k = 0; out.length < N; k++) {
    const m = Math.min(SHELL[k], N - out.length);
    const r = 0.62 * k;
    for (let j = 0; j < m; j++) {
      if (k === 0) {
        out.push([0, 0, 0]);
        continue;
      }
      const y = 1 - (2 * (j + 0.5)) / m;
      const s = Math.sqrt(1 - y * y);
      const th = j * Math.PI * (3 - Math.sqrt(5)) + k;
      out.push([r * s * Math.cos(th), r * y, r * s * Math.sin(th)]);
    }
  }
  return out;
};
// k: thứ tự trong loại của nó (proton thứ k sáng theo `lit`, vị trí sau khi tách lấy từ pack(p) hoặc pack(n)).
const nucleons = (p: number, n: number) => {
  const N = p + n;
  const c = [0, 0];
  return pack(N).map((pos, i) => {
    const isP = Math.floor(((i + 1) * p) / N) > Math.floor((i * p) / N);
    return { pos, isP, k: c[isP ? 0 : 1]++ };
  });
};
const SHELLS = [2, 8, 8, 18];
const shellR = (k: number) => 3.2 + 1.7 * k;

export type AtomProps = {
  readonly p: number;
  readonly n: number;
  readonly e: number;
  readonly size: number; // px, khung vuông
  readonly zoom?: number; // 1 = cả nguyên tử; lớn hơn = tiến vào hạt nhân
  readonly glow?: number; // 0–1 quầng vàng quanh hạt nhân
  readonly lit?: number; // số proton sáng (đếm lần lượt); mặc định tất cả
  readonly eShown?: number; // số electron hiện
  readonly split?: number; // 0–1 tách proton sang trái, neutron sang phải
  readonly hiN?: number; // số neutron cuối tô màu nhấn (neutron thừa giữa hai đồng vị)
  readonly tilt?: number; // nghiêng thêm (rad); nguyên tử 1–2 lớp vỏ cần −0,6 để vòng trong cùng không nhìn cạnh thành một vạch
};

const AtomScene: FC<AtomProps> = ({ p, n, e, zoom = 1, glow = 0, lit = p, eShown = e, split = 0, hiN = 0, tilt = 0 }) => {
  const f = useCurrentFrame();
  const parts = nucleons(p, n);
  const nR = Math.max(...parts.map(({ pos }) => Math.hypot(...pos))) + 0.5;
  const sp = pack(p);
  const sn = pack(n);
  const shells: number[] = [];
  for (let left = e, k = 0; left > 0; k++) {
    shells.push(Math.min(SHELLS[k], left));
    left -= SHELLS[k];
  }
  const fit = 4.6 / (shellR(Math.max(0, shells.length - 1)) + 0.5);
  let ei = 0;
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[6, 8, 10]} intensity={2.4} />
      <pointLight position={[-8, -4, 6]} intensity={40} color={C.e} />
      {/* Nhóm ngoài chỉ nghiêng, không xoay: khi tách, proton luôn ở trái, neutron ở phải màn hình. */}
      <group scale={fit * zoom} rotation={[0.35 + tilt, 0, 0]}>
        {[true, false].map((wantP) => (
          <group key={String(wantP)} position={[(wantP ? -1 : 1) * split * (nR + 0.4), 0, 0]} rotation={[0, f * 0.012, 0]}>
            {parts
              .filter((x) => x.isP === wantP)
              .map(({ pos, isP, k }) => {
                const t = isP ? sp[k] : sn[k];
                const at: V3 = [pos[0] + split * (t[0] - pos[0]), pos[1] + split * (t[1] - pos[1]), pos[2] + split * (t[2] - pos[2])];
                const on = !isP || k < lit;
                const hot = !isP && k >= n - hiN;
                return (
                  <mesh key={k} position={at}>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial
                      color={isP ? C.p : hot ? C.hi : C.n}
                      emissive={isP ? C.p : hot ? C.hi : "#000000"}
                      emissiveIntensity={(isP && on) || hot ? 0.25 : 0}
                      roughness={0.45}
                      transparent={!on}
                      opacity={on ? 1 : 0.25}
                    />
                  </mesh>
                );
              })}
          </group>
        ))}
        {glow > 0 ? (
          <mesh>
            <sphereGeometry args={[nR + 0.5, 32, 32]} />
            <meshBasicMaterial color={C.hi} transparent opacity={0.22 * glow} depthWrite={false} blending={AdditiveBlending} side={BackSide} />
          </mesh>
        ) : null}
        <group rotation={[0, f * 0.006, 0]}>
          {shells.map((count, k) => (
            <group key={k} rotation={[1.25 + k * 0.45, 0, k * 0.8]}>
              <mesh>
                <torusGeometry args={[shellR(k), 0.02, 8, 160]} />
                <meshBasicMaterial color={C.e} transparent opacity={0.35} />
              </mesh>
              {Array.from({ length: count }, (_, j) => {
                const idx = ei++;
                const a = (2 * Math.PI * j) / count + f * (0.03 - k * 0.006);
                return idx < eShown ? (
                  <mesh key={j} position={[shellR(k) * Math.cos(a), shellR(k) * Math.sin(a), 0]}>
                    <sphereGeometry args={[0.22, 20, 20]} />
                    <meshStandardMaterial color={C.e} emissive={C.e} emissiveIntensity={0.8} />
                  </mesh>
                ) : null;
              })}
            </group>
          ))}
          {/* Quầng vỏ mờ dần khi phóng to, để không lộ khung vuông của canvas. */}
          <mesh>
            <sphereGeometry args={[shellR(shells.length - 1) + 0.5, 48, 48]} />
            <meshBasicMaterial color={C.e} transparent opacity={0.05 * Math.max(0, Math.min(1, 2 - zoom))} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </>
  );
};

export const Atom: FC<AtomProps> = (props) => (
  <div style={{ width: props.size, height: props.size, flex: "none" }}>
    <ThreeCanvas width={props.size} height={props.size} camera={{ position: [0, 0, 16], fov: 40 }}>
      <AtomScene {...props} />
    </ThreeCanvas>
  </div>
);

// ── Cân hai đĩa (SVG) ───────────────────────────────────
// tilt < 0: đĩa trái nặng hơn. left/right: nội dung vẽ trong đĩa, gốc toạ độ ở đáy đĩa.
export const Balance: FC<{ tilt: number; left: ReactNode; right: ReactNode; width?: number }> = ({ tilt, left, right, width = 640 }) => {
  const a = (tilt * Math.PI) / 180;
  const L = 230;
  const end = (s: number): [number, number] => [320 + s * L * Math.cos(a), 110 + s * L * Math.sin(a)];
  const pan = (s: number, body: ReactNode) => {
    const [x, y] = end(s);
    return (
      <g transform={`translate(${x} ${y})`}>
        <line x1={0} y1={0} x2={-70} y2={130} stroke={C.line} strokeWidth={3} />
        <line x1={0} y1={0} x2={70} y2={130} stroke={C.line} strokeWidth={3} />
        <path d="M -90 130 Q 0 170 90 130 Z" fill={C.card} stroke={C.ink} strokeWidth={3} />
        <g transform="translate(0 130)">{body}</g>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 640 460" width={width} height={(width * 460) / 640}>
      <path d="M 320 110 L 320 420 M 230 430 L 410 430" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <line x1={end(-1)[0]} y1={end(-1)[1]} x2={end(1)[0]} y2={end(1)[1]} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <circle cx={320} cy={110} r={12} fill={C.hi} />
      {pan(-1, left)}
      {pan(1, right)}
    </svg>
  );
};

