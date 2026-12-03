// Cảnh của video 0002 nguyên tố hoá học. SCENES["<cụm>-<câu bắt đầu>"] khớp beats.ts; shared/beatVideo bọc BeatCtx để cảnh biết lúc từng câu bắt đầu.
// Màu, khung, chữ, mô hình nguyên tử 3D, cân: shared/hoa.tsx (dùng chung với tập 1).
// Mục tiêu chuyển động (SPEC): mọi nhịp có chuyển động nền (Frame drift, vật quay, dao động), số chạy thay vì hiện thẳng, vật bay vào chỗ.
// Bố cục: khung flex + gap cố định; chồng lớp bằng grid (gridArea 1/1), không absolute.
import { type CSSProperties, type FC, type ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { dur, ease, usePop, useTween } from "../../../shared/motion";
import { mau } from "../../../shared/shots/chung";
import { Atom, Balance, Ball, C, Card, FONT, Formula, Frame, Pill, txt, useCue, useIn, useLen } from "../../../shared/hoa";

// ── Nhịp thời gian ──────────────────────────────────────
// Nguyên tử của tập 2 (H, C, O ít lớp vỏ): nghiêng thêm để thấy vòng electron.
const A3: FC<Parameters<typeof Atom>[0]> = (props) => <Atom tilt={-0.6} {...props} />;
const useT = () => useCurrentFrame() / useVideoConfig().fps;
// Dao động liên tục: w(chu kỳ/giây, pha) trong [-1, 1].
const useWave = () => {
  const t = useT();
  return (hz = 0.5, phase = 0) => Math.sin(t * hz * 2 * Math.PI + phase);
};
// Hiện dần + trượt ngang từ giây `at`.
const useSlide = () => {
  const k = useTween();
  return (at: number, dx = -80): CSSProperties => {
    const v = k(at, at + dur.base);
    return { opacity: v, transform: `translateX(${(1 - v) * dx}px)` };
  };
};
// Loé: 1 ở giây `at`, tắt dần trong 0,8 s (quầng sáng khi hạt vào hạt nhân).
const useFlash = () => {
  const k = useTween();
  return (at: number) => k(at - 0.01, at) * (1 - k(at, at + 0.8));
};
const fmt = (v: number, d = 0) => v.toFixed(d).replace(".", ",");

// ── Khối hình dùng lại ──────────────────────────────────
// Ô nguyên tố tự vẽ, lắc 3D liên tục.
const Tile: FC<{ z: number; sym: string; name: string; mass: ReactNode; size?: number; style?: CSSProperties }> = ({ z, sym, name, mass, size = 420, style }) => {
  const w = useWave();
  return (
    <div style={{ perspective: 1600, flex: "none", ...style }}>
      <div
        style={{
          width: size,
          height: size * 1.15,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: size * 0.08,
          boxSizing: "border-box",
          borderRadius: size * 0.08,
          border: `${Math.max(3, size * 0.012)}px solid ${C.hi}`,
          background: C.card,
          transform: `rotateY(${16 * w(0.22)}deg) rotateX(${6 * w(0.15, 1)}deg)`,
        }}
      >
        <div style={txt(size * 0.13, C.ink, 600)}>{z}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.02 }}>
          <div style={txt(size * 0.38)}>{sym}</div>
          <div style={txt(size * 0.09, C.ink, 400)}>{name}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", ...txt(size * 0.15, C.hi) }}>{mass}</div>
      </div>
    </div>
  );
};

// Kí hiệu nguyên tử ᴬ_Z X: A (vàng) trên, Z (đỏ, = số proton) dưới, bên trái chữ.
const Sym: FC<{ a: ReactNode; z: ReactNode; x: ReactNode; size?: number; aStyle?: CSSProperties; zStyle?: CSSProperties; xStyle?: CSSProperties }> = ({
  a,
  z,
  x,
  size = 220,
  aStyle,
  zStyle,
  xStyle,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.06, flex: "none" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: size * 0.18 }}>
      <div style={{ ...txt(size * 0.42, C.hi), ...aStyle }}>{a}</div>
      <div style={{ ...txt(size * 0.42, C.p), ...zStyle }}>{z}</div>
    </div>
    <div style={{ ...txt(size), ...xStyle }}>{x}</div>
  </div>
);

// Bộ đếm hạt: viên hạt, số (lăn), nhãn.
const Counter: FC<{ label: string; value: number; color: string; size?: number; style?: CSSProperties }> = ({ label, value, color, size = 88, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 24, ...style }}>
    <Ball color={color} size={size * 0.6} />
    <div style={{ ...txt(size, color), fontVariantNumeric: "tabular-nums", minWidth: size * 1.25 }}>{value}</div>
    <div style={txt(size * 0.45, C.ink, 400)}>{label}</div>
  </div>
);

// Nhãn lật (rotateX) từ a sang b theo v 0–1.
const Flip: FC<{ v: number; a: ReactNode; b: ReactNode; style?: CSSProperties }> = ({ v, a, b, style }) => (
  <div style={{ perspective: 800 }}>
    <div style={{ transform: `rotateX(${v < 0.5 ? v * 180 : (v - 1) * 180}deg)`, ...style }}>{v < 0.5 ? a : b}</div>
  </div>
);

// Gạch chéo vẽ dần lên nội dung.
const Strike: FC<{ v: number; children: ReactNode; color?: string }> = ({ v, children, color = C.p }) => (
  <div style={{ display: "grid" }}>
    <div style={{ gridArea: "1 / 1" }}>{children}</div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ gridArea: "1 / 1", width: "100%", height: "100%", overflow: "visible", contain: "size" }}>
      <line x1={-4} y1={78} x2={104} y2={22} stroke={color} strokeWidth={10} vectorEffect="non-scaling-stroke" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} />
    </svg>
  </div>
);

// Hạt bay vào tâm (v 0 → 1) hoặc bay ra (v 1 → 0) trên nội dung; chỉ hiện khi đang bay.
const Fly: FC<{ v: number; color: string; dx: number; dy: number; count?: number; size?: number; children: ReactNode }> = ({ v, color, dx, dy, count = 1, size = 70, children }) => (
  <div style={{ display: "grid", placeItems: "center", flex: "none" }}>
    <div style={{ gridArea: "1 / 1" }}>{children}</div>
    {Array.from({ length: count }, (_, j) => (
      <div key={j} style={{ gridArea: "1 / 1", opacity: v > 0.02 && v < 0.98 ? 1 : 0, transform: `translate(${(1 - v) * (dx + j * 60)}px, ${(1 - v) * (dy - j * 40)}px)` }}>
        <Ball color={color} size={size} />
      </div>
    ))}
  </div>
);

// Bảng tuần hoàn 118 ô (18 cột × 7 hàng, họ f tách xuống 2 hàng dưới). at: giây bắt đầu đổ sóng (null = hiện sẵn). hl: Z → độ nổi 0–1.
const SYM =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(
    " ",
  );
const cell = (z: number): [col: number, row: number] => {
  if (z === 1) return [1, 1];
  if (z === 2) return [18, 1];
  if (z <= 4) return [z - 2, 2];
  if (z <= 10) return [z + 8, 2];
  if (z <= 12) return [z - 10, 3];
  if (z <= 18) return [z, 3];
  if (z <= 36) return [z - 18, 4];
  if (z <= 54) return [z - 36, 5];
  if (z <= 56) return [z - 54, 6];
  if (z <= 71) return [z - 54, 9]; // La–Lu
  if (z <= 86) return [z - 68, 6];
  if (z <= 88) return [z - 86, 7];
  if (z <= 103) return [z - 86, 10]; // Ac–Lr
  return [z - 100, 7];
};
const PTable: FC<{ s: number; at?: number | null; hl?: Record<number, number>; dim?: number }> = ({ s, at = null, hl = {}, dim = 0 }) => {
  const k = useTween();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(18, ${s}px)`, gridTemplateRows: `repeat(7, ${s}px) ${s * 0.4}px repeat(2, ${s}px)`, gap: s * 0.08, flex: "none" }}>
      {SYM.map((sym, i) => {
        const z = i + 1;
        const [c, r] = cell(z);
        const d = at === null ? -9 : at + c * 0.05 + r * 0.03;
        const v = k(d, d + dur.base);
        const h = hl[z] ?? 0;
        return (
          <div
            key={z}
            style={{
              gridColumn: c,
              gridRow: r,
              position: "relative",
              zIndex: h > 0 ? 1 : 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0,
              borderRadius: s * 0.12,
              background: `color-mix(in srgb, ${C.hi} ${h * 30}%, ${C.card})`,
              border: `${Math.max(1.5, s * 0.03)}px solid color-mix(in srgb, ${C.hi} ${h * 100}%, ${C.line})`,
              opacity: v * (1 - dim * (1 - h)),
              transform: `translateY(${(1 - v) * -s * 1.5}px) scale(${1 + 0.45 * h})`,
            }}
          >
            <div style={{ ...txt(s * 0.2, C.ink, 400), lineHeight: 1.15 }}>{z}</div>
            <div style={{ ...txt(s * 0.36, h > 0 ? C.hi : C.ink), lineHeight: 1.15 }}>{sym}</div>
          </div>
        );
      })}
    </div>
  );
};

// Ba thẻ bước đọc kí hiệu (B03). lit: thẻ đang sáng (0 = chưa).
const STEPS = [
  { n: "①", t: "Chữ → nguyên tố", c: C.ink },
  { n: "②", t: "Số dưới Z → p = e = Z", c: C.p },
  { n: "③", t: "n = A − Z", c: C.hi },
];
const Steps: FC<{ lit: number; at: number; litAt: number }> = ({ lit, at, litAt }) => {
  const slide = useSlide();
  const k = useTween();
  const on = k(litAt, litAt + dur.base);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
      {STEPS.map((s, i) => {
        const v = i + 1 === lit ? on : 0;
        const sl = slide(at + i * 0.12, 120);
        return (
          <div
            key={s.n}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              padding: "26px 40px",
              borderRadius: 24,
              background: C.card,
              border: `3px solid color-mix(in srgb, ${s.c} ${v * 100}%, ${C.line})`,
              opacity: (sl.opacity as number) * (i + 1 !== lit ? 0.45 : 1),
              transform: `${sl.transform} scale(${1 + 0.05 * v})`,
            }}
          >
            <div style={txt(64, s.c)}>{s.n}</div>
            <div style={txt(52)}>{s.t}</div>
          </div>
        );
      })}
    </div>
  );
};
// Kí hiệu chung ᴬ_Z X của B03; phần đang được đọc sáng và nảy.
const SymAZX: FC<{ glow: "x" | "z" | "az" | null; at: number }> = ({ glow, at }) => {
  const k = useTween();
  const g = k(at, at + dur.base);
  const lift = (on: boolean, s = 0.18): CSSProperties => (on ? { transform: `scale(${1 + s * g})`, textShadow: `0 0 ${30 * g}px currentColor` } : { opacity: glow ? 0.5 : 1 });
  return <Sym a="A" z="Z" x="X" size={260} aStyle={lift(glow === "az")} zStyle={lift(glow === "z" || glow === "az")} xStyle={lift(glow === "x", 0.06)} />;
};

// Ba nguyên tử hydrogen (B04). n: số neutron từng nguyên tử; focus: nguyên tử đang nói (−1 = cả ba).
const H_SYM = ["¹H", "²H", "³H"];
const H_NAME = ["hydrogen", "deuterium", "tritium"];
const HRow: FC<{ n: readonly number[]; focus?: number; glow?: readonly number[]; label?: (i: number) => ReactNode; fly?: { i: number; v: number; count: number } }> = ({
  n,
  focus = -1,
  glow = [0, 0, 0],
  label,
  fly,
}) => (
  <div style={{ flex: 1, display: "flex", justifyContent: "center", gap: 48 }}>
    {n.map((ni, i) => {
      const atom = <A3 p={1} n={ni} e={1} size={440} glow={glow[i]} />;
      return (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: focus < 0 || focus === i ? 1 : 0.35 }}>
          {fly && fly.i === i ? (
            <Fly v={fly.v} color={C.n} dx={-260} dy={-220} count={fly.count}>
              {atom}
            </Fly>
          ) : (
            atom
          )}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minHeight: 130 }}>{label ? label(i) : null}</div>
        </div>
      );
    })}
  </div>
);

// Bốn thẻ tóm tắt (B07). upto: số thẻ đã hiện; thẻ thứ upto lật ở giây `at`.
const SUM: { t: string; d: string }[] = [
  { t: "Nguyên tố", d: "tập hợp nguyên tử cùng số p (Z)" },
  { t: "Kí hiệu nguyên tử", d: "số khối A ở trên, Z ở dưới" },
  { t: "Đồng vị", d: "cùng p, khác n · đọc: tên + số khối" },
  { t: "Nguyên tử khối TB", d: "trung bình theo tỉ lệ đồng vị: Cl 35,5" },
];
const Summary: FC<{ upto: number; at: number }> = ({ upto, at }) => {
  const k = useTween();
  const w = useWave();
  const card = (i: number) => {
    const v = i + 1 < upto ? 1 : i + 1 === upto ? k(at, at + dur.slow, 0, 1, ease.out) : 0;
    return (
      <div key={i} style={{ flex: 1, perspective: 1400 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36,
            height: 300,
            padding: "0 48px",
            borderRadius: 28,
            background: C.card,
            border: `3px solid ${i + 1 === upto ? C.hi : C.line}`,
            opacity: v,
            transform: `rotateX(${(1 - v) * 90}deg)`,
          }}
        >
          <div style={{ ...txt(110, C.hi), transform: `translateY(${10 * w(0.4, i)}px)` }}>{i + 1}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={txt(56)}>{SUM[i].t}</div>
            <div style={txt(38, C.ink, 400)}>{SUM[i].d}</div>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 36 }}>
      <div style={{ display: "flex", gap: 36 }}>
        {card(0)}
        {card(1)}
      </div>
      <div style={{ display: "flex", gap: 36 }}>
        {card(2)}
        {card(3)}
      </div>
    </div>
  );
};

// Cột chữ bên trái/phải: mỗi dòng một div, gap cố định.
const Col: FC<{ children: ReactNode; gap?: number; style?: CSSProperties }> = ({ children, gap = 32, style }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>
);

const Cl = { p: 17, n: 18, e: 17 };
const O_COLOR = mau.series[3]; // ponytail: màu nguyên tử O trong hình phân tử, khác màu ba loại hạt
const O16 = { p: 8, n: 8, e: 8 };
// 25 trong 100 ô là Cl-37, rải đều (37 nguyên tố cùng 100 nên i·37 mod 100 là hoán vị).
const is37 = (i: number) => (i * 37 + 11) % 100 < 25;

export const SCENES: Record<string, FC> = {
  // ── B01 · Hook ─────────────────────────────────────────
  // Chữ hiện ngay khung đầu (không mờ vào), ô Cl lắc 3D.
  "B01-1": () => {
    const k = useTween();
    return (
      <Frame drift>
        <Col gap={28}>
          <div style={{ ...txt(64, C.hi), letterSpacing: 4 }}>HOÁ HỌC LỚP 10</div>
          <div style={txt(124)}>Nguyên tố</div>
          <div style={txt(124)}>hoá học</div>
        </Col>
        <div style={{ transform: `scale(${k(0, 2.4, 0.92, 1, ease.inOut)})` }}>
          <Tile z={17} sym="Cl" name="chlorine (clo)" mass="35,5 ?" size={460} />
        </div>
      </Frame>
    );
  },
  // Câu đố tập 1 trượt vào; số 35 bay lên ô Cl.
  "B01-2": () => {
    const slide = useSlide();
    const show = useIn();
    const k = useTween();
    const pop = usePop();
    const v = k(1.6, 2.4, 0, 1, ease.inOut);
    return (
      <Frame drift>
        <Col gap={28}>
          <Card style={slide(0, -200)}>
            <div style={txt(40, C.ink, 400)}>Câu đố tập 1</div>
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
              <Ball color={C.p} size={56} />
              <div style={txt(64)}>17 p</div>
              <Ball color={C.n} size={56} />
              <div style={txt(64)}>18 n</div>
            </div>
            <div style={{ ...txt(80, C.hi), ...show(0.8) }}>A = 35</div>
          </Card>
          <div style={{ ...txt(48), ...show(1.2) }}>Đáp án: nguyên tử clo, số khối 35</div>
        </Col>
        <Tile z={17} sym="Cl" name="chlorine (clo)" size={440} mass={<span style={{ opacity: v, transform: `translateY(${(1 - v) * 200}px) scale(${pop(2.4)})`, display: "inline-block" }}>35</span>} />
      </Frame>
    );
  },
  // 35 lăn thành 35,5; phần ,5 nảy sáng.
  "B01-3": () => {
    const k = useTween();
    const show = useIn();
    const pop = usePop();
    const m = 35 + k(1.4, 2.6, 0, 0.5, ease.inOut);
    return (
      <Frame drift>
        <Col gap={28}>
          <div style={{ ...txt(56, C.ink, 400), ...show(0) }}>Bảng tuần hoàn ghi</div>
          <div style={{ ...txt(72), ...show(0.6) }}>Nguyên tử khối của clo</div>
          <div style={{ display: "flex", gap: 0, ...show(1.4) }}>
            <div style={txt(200, C.hi)}>35</div>
            <div style={{ ...txt(200, C.p), transform: `scale(${pop(2.6, 1.4)})`, opacity: k(2.5, 2.6) }}>,5</div>
          </div>
        </Col>
        <Tile z={17} sym="Cl" name="chlorine (clo)" size={460} mass={fmt(m, 1)} />
      </Frame>
    );
  },
  // Proton cắt đôi, nửa hạt rung rồi bị gạch.
  "B01-4": () => {
    const k = useTween();
    const show = useIn();
    const w = useWave();
    const gap = k(1.2, 2, 0, 90, ease.out);
    const shake = k(2, 2.1) * (1 - k(2.1, 4)) * 10 * w(6);
    const S = 340;
    const half = (side: -1 | 1) => (
      <div style={{ width: S / 2, height: S, overflow: "hidden", display: "flex", justifyContent: side < 0 ? "flex-start" : "flex-end", transform: `translate(${side * gap * 0.5 + shake}px, ${side * shake}px) rotate(${side * gap * 0.1}deg)` }}>
        <Ball color={C.p} size={S} />
      </div>
    );
    return (
      <Frame drift>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, flex: "none", width: 720 }}>
          <Strike v={k(4.2, 5)}>
            <div style={{ display: "flex", gap: 0, padding: 40 }}>
              {half(-1)}
              {half(1)}
            </div>
          </Strike>
          <div style={{ ...txt(56, C.p), ...show(2.4) }}>½ proton? Không có</div>
        </div>
        <Col gap={28}>
          <div style={{ ...txt(72), ...show(0.2) }}>Không nguyên tử clo nào</div>
          <div style={{ ...txt(72, C.hi), ...show(0.9) }}>nặng 35,5</div>
          <div style={{ ...txt(48, C.ink, 400), ...show(3.6) }}>Hạt chỉ đếm được nguyên: 1, 2, 3…</div>
        </Col>
      </Frame>
    );
  },
  // Dấu hỏi đập vào, camera đẩy về ô Cl.
  "B01-5": () => {
    const k = useTween();
    const len = useLen();
    const v = k(0.1, 0.6, 0, 1, ease.pop);
    return (
      <Frame>
        <div style={{ flex: 1, display: "grid", placeItems: "center", transform: `scale(${k(0, len, 1, 1.3, ease.in)})` }}>
          <div style={{ gridArea: "1 / 1" }}>
            <Tile z={17} sym="Cl" name="chlorine (clo)" mass="35,5" size={460} />
          </div>
          <div style={{ gridArea: "1 / 1", ...txt(520, C.hi), opacity: Math.min(1, v * 2) * 0.9, transform: `scale(${2.2 - 1.2 * v}) translateX(260px)` }}>?</div>
        </div>
      </Frame>
    );
  },

  // ── B02 · Phần 1: Nguyên tố hoá học ────────────────────
  "B02-1": () => {
    const show = useIn();
    const cue = useCue();
    const pop = usePop();
    const c2 = cue(2);
    return (
      <Frame tag="Phần 1 · Nguyên tố hoá học" note drift>
        <Col gap={36}>
          <div style={{ ...txt(84), ...show(0.1) }}>Nguyên tố hoá học</div>
          <Card style={show(c2 + 0.3)}>
            <div style={txt(52, C.ink, 400)}>= tập hợp những nguyên tử</div>
            <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
              <div style={txt(64)}>cùng số proton</div>
              <div style={{ ...txt(96, C.p), transform: `scale(${pop(cue(2, 0.75), 1.5)})`, opacity: show(cue(2, 0.7)).opacity }}>Z</div>
            </div>
          </Card>
        </Col>
        <A3 {...Cl} size={720} glow={0.4} />
      </Frame>
    );
  },
  // Ba nguyên tử Cl, neutron đổi liên tục, nhãn vẫn Cl.
  "B02-3": () => {
    const t = useT();
    const show = useIn();
    const slide = useSlide();
    return (
      <Frame note drift style={{ flexDirection: "column", justifyContent: "center", gap: 24 }}>
        <div style={{ display: "flex", gap: 48 }}>
          {[0, 1, 2].map((i) => {
            const n = Math.floor(t / 1.1 + i * 0.5) % 2 ? 20 : 18;
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, ...slide(i * 0.2, 200) }}>
                <div style={txt(72, C.hi)}>Cl</div>
                <A3 p={17} n={n} e={17} size={420} />
                <div style={{ ...txt(40, C.ink, 400), fontVariantNumeric: "tabular-nums" }}>17 p · {n} n</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...txt(56), ...show(1.6) }}>17 proton → luôn là clo, neutron bao nhiêu cũng vậy</div>
      </Frame>
    );
  },
  // Một proton bay vào: Cl → Ar.
  "B02-4": () => {
    const k = useTween();
    const t = useT();
    const flash = useFlash();
    const v = k(0.15, 0.9, 0, 1, ease.inOut);
    const p = t >= 0.9 ? 18 : 17;
    return (
      <Frame note drift>
        <Fly v={v} color={C.p} dx={-420} dy={-260}>
          <A3 p={p} n={20} e={p} size={700} glow={flash(0.9)} />
        </Fly>
        <Col gap={36}>
          <Flip v={k(0.8, 1.1, 0, 1, ease.inOut)} a={<div style={txt(200, C.hi)}>Cl</div>} b={<div style={txt(200, C.hi)}>Ar</div>} />
          <div style={{ ...txt(64), fontVariantNumeric: "tabular-nums" }}>{p} proton</div>
          <div style={txt(48, C.ink, 400)}>{p === 18 ? "argon" : "clo"}</div>
        </Col>
      </Frame>
    );
  },
  // Quay về Cl, một proton bay ra: Cl → S.
  "B02-5": () => {
    const k = useTween();
    const t = useT();
    const flash = useFlash();
    const v = 1 - k(0.6, 1.3, 0, 1, ease.inOut);
    const p = t >= 0.6 ? 16 : 17;
    return (
      <Frame note drift>
        <Fly v={v} color={C.p} dx={420} dy={-260}>
          <A3 p={p} n={16} e={p} size={700} glow={flash(0.6)} />
        </Fly>
        <Col gap={36}>
          <Flip v={k(0.5, 0.8, 0, 1, ease.inOut)} a={<div style={txt(200, C.hi)}>Cl</div>} b={<div style={txt(200, C.hi)}>S</div>} />
          <div style={{ ...txt(64), fontVariantNumeric: "tabular-nums" }}>{p} proton</div>
          <div style={txt(48, C.ink, 400)}>{p === 16 ? "sulfur (lưu huỳnh)" : "clo"}</div>
        </Col>
      </Frame>
    );
  },
  // Ba ô S · Cl · Ar, số proton đếm lên.
  "B02-6": () => {
    const slide = useSlide();
    const show = useIn();
    const k = useTween();
    const row = [
      { z: 16, s: "S", n: "sulfur" },
      { z: 17, s: "Cl", n: "chlorine" },
      { z: 18, s: "Ar", n: "argon" },
    ];
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 40 }}>
        <div style={{ display: "flex", gap: 64 }}>
          {row.map((r, i) => (
            <div key={r.s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, ...slide(i * 0.15, 240) }}>
              <Tile z={Math.round(k(0.2 + i * 0.15, 1.2 + i * 0.15, 0, r.z))} sym={r.s} name={r.n} mass="" size={300} />
              <div style={txt(52, C.p)}>{Math.round(k(0.2 + i * 0.15, 1.2 + i * 0.15, 0, r.z))} p</div>
            </div>
          ))}
        </div>
        <div style={{ ...txt(64), ...show(1.2) }}>Số proton quyết định nguyên tố</div>
      </Frame>
    );
  },
  // Lưới 118 ô đổ sóng, bộ đếm chạy tới 118.
  "B02-7": () => {
    const k = useTween();
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
          <div style={{ ...txt(96, C.hi), fontVariantNumeric: "tabular-nums" }}>{Math.round(k(0.1, 1.9, 0, 118, ease.inOut))}</div>
          <div style={txt(52)}>nguyên tố đã biết</div>
        </div>
        <PTable s={66} at={0} />
      </Frame>
    );
  },
  // Ô H, O, Cl nổi lên; ba thẻ kí hiệu gõ ra.
  "B02-8": () => {
    const k = useTween();
    const show = useIn();
    const cue = useCue();
    const at = [cue(1, 0.62), cue(1, 0.75), cue(1, 0.88)];
    const cards = [
      { s: "H", n: "hydrogen" },
      { s: "O", n: "oxygen" },
      { s: "Cl", n: "chlorine (clo)" },
    ];
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 28 }}>
        <div style={{ ...txt(56), ...show(0.2) }}>Kí hiệu: 1 hoặc 2 chữ cái, chữ đầu viết hoa</div>
        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <PTable s={54} hl={{ 1: k(at[0], at[0] + 0.4), 8: k(at[1], at[1] + 0.4), 17: k(at[2], at[2] + 0.4) }} dim={0.5 * k(at[0] - 0.4, at[0])} />
          <Col gap={24}>
            {cards.map((c, i) => (
              <div key={c.s} style={{ display: "flex", alignItems: "baseline", gap: 24, ...show(at[i]) }}>
                <div style={{ display: "flex", width: 150 }}>
                  <div style={txt(104, C.hi)}>{c.s[0]}</div>
                  <div style={txt(104)}>{c.s.slice(1)}</div>
                </div>
                <div style={txt(40, C.ink, 400)}>{c.n}</div>
              </div>
            ))}
          </Col>
        </div>
      </Frame>
    );
  },

  // ── B03 · Phần 2: Kí hiệu nguyên tử ────────────────────
  // Chữ X rơi vào giữa.
  "B03-1": () => {
    const show = useIn();
    const cue = useCue();
    const k = useTween();
    const w = useWave();
    const c2 = cue(2);
    const v = k(c2, c2 + dur.slow, 0, 1, ease.pop);
    return (
      <Frame tag="Phần 2 · Kí hiệu nguyên tử" drift style={{ justifyContent: "center" }}>
        <Col gap={36} style={{ flex: "none", width: 760 }}>
          <div style={{ ...txt(84), ...show(0.1) }}>Kí hiệu nguyên tử</div>
          <div style={{ ...txt(48, C.ink, 400), ...show(c2 + 0.4) }}>X: kí hiệu nguyên tố</div>
        </Col>
        <div style={{ display: "grid", placeItems: "center" }}>
          <div style={{ gridArea: "1 / 1", width: 340, height: 420, borderRadius: 28, border: `5px dashed ${C.line}`, opacity: k(0.4, 0.9) * (1 - v) * (0.6 + 0.4 * w(1.2)) }} />
          <div style={{ gridArea: "1 / 1", ...txt(360), opacity: Math.min(1, v * 3), transform: `translateY(${(1 - v) * -500}px)` }}>X</div>
        </div>
      </Frame>
    );
  },
  // Z bay vào góc dưới, A vào góc trên.
  "B03-3": () => {
    const k = useTween();
    const slide = useSlide();
    const cue = useCue();
    const z = k(cue(3, 0.2), cue(3, 0.2) + dur.slow, 0, 1, ease.out);
    const a = k(cue(3, 0.65), cue(3, 0.65) + dur.slow, 0, 1, ease.out);
    return (
      <Frame drift style={{ justifyContent: "center", gap: 120 }}>
        <Sym
          a="A"
          z="Z"
          x="X"
          size={300}
          aStyle={{ opacity: a, transform: `translate(${(1 - a) * -300}px, ${(1 - a) * -300}px)` }}
          zStyle={{ opacity: z, transform: `translate(${(1 - z) * -300}px, ${(1 - z) * 300}px)` }}
        />
        <Col gap={48} style={{ flex: "none", width: 820 }}>
          <div style={{ ...txt(56, C.hi), ...slide(cue(3, 0.65) + 0.2, 120) }}>A: số khối (trên)</div>
          <div style={{ ...txt(56, C.p), ...slide(cue(3, 0.2) + 0.2, 120) }}>Z: số proton (dưới)</div>
        </Col>
      </Frame>
    );
  },
  "B03-4": () => {
    const cue = useCue();
    return (
      <Frame drift>
        <SymAZX glow="x" at={cue(5)} />
        <Steps lit={1} at={0} litAt={cue(5)} />
      </Frame>
    );
  },
  "B03-6": () => (
    <Frame drift>
      <SymAZX glow="z" at={0.1} />
      <Steps lit={2} at={-1} litAt={0.1} />
    </Frame>
  ),
  "B03-7": () => (
    <Frame drift>
      <SymAZX glow="az" at={0.1} />
      <Steps lit={3} at={-1} litAt={0.1} />
    </Frame>
  ),
  // Kí hiệu biến thành ¹⁶₈O, mô hình oxygen rỗng hiện.
  "B03-8": () => {
    const k = useTween();
    const show = useIn();
    const v = k(0.2, 0.7, 0, 1, ease.inOut);
    const sw = (a: string, b: string) => <Flip v={v} a={a} b={b} />;
    return (
      <Frame note drift>
        <Col gap={40} style={{ alignItems: "center" }}>
          <Sym a={sw("A", "16")} z={sw("Z", "8")} x={sw("X", "O")} size={300} />
          <div style={{ ...txt(52, C.ink, 400), ...show(1) }}>oxygen: A = 16, Z = 8</div>
        </Col>
        <div style={show(0.6, 60)}>
          <A3 p={8} n={0} e={8} eShown={0} lit={0} size={640} />
        </div>
      </Frame>
    );
  },
  // Số bay vào bộ đếm, hạt mọc trong mô hình.
  "B03-9": () => {
    const k = useTween();
    const slide = useSlide();
    const flash = useFlash();
    const t = useT();
    const cue = useCue();
    const nAt = cue(9, 0.62);
    const pe = Math.round(k(0.3, 1.6, 0, 8));
    const n = Math.round(k(nAt, nAt + 0.8, 0, 8));
    return (
      <Frame note drift>
        <Col gap={36}>
          <Sym a="16" z="8" x="O" size={200} />
          <Counter label="proton" value={pe} color={C.p} style={slide(0.2, -300)} />
          <Counter label="electron" value={pe} color={C.e} style={slide(0.5, -300)} />
          <div style={{ display: "flex", alignItems: "center", gap: 32, ...slide(nAt - 0.5, -300) }}>
            <Counter label="neutron" value={n} color={C.n} />
            <div style={txt(48, C.hi)}>16 − 8</div>
          </div>
        </Col>
        <A3 p={8} n={t >= nAt + 0.4 ? 8 : 0} e={8} lit={pe} eShown={pe} size={640} glow={flash(nAt + 0.4)} />
      </Frame>
    );
  },
  // Bộ đếm và mô hình gom quanh kí hiệu.
  "B03-10": () => {
    const k = useTween();
    const show = useIn();
    const g = k(0, 1.2, 0, 1, ease.inOut);
    return (
      <Frame note drift style={{ justifyContent: "center", gap: 48 * (2 - g) }}>
        <Col gap={32} style={{ flex: "none", alignItems: "center" }}>
          <Sym a="16" z="8" x="O" size={240} />
          <div style={{ display: "flex", gap: 40 * (2 - g) }}>
            <Counter label="p" value={8} color={C.p} size={72} />
            <Counter label="e" value={8} color={C.e} size={72} />
            <Counter label="n" value={8} color={C.n} size={72} />
          </div>
          <div style={{ ...txt(48, C.hi), ...show(0.9) }}>Một kí hiệu, đủ ba loại hạt</div>
        </Col>
        <div style={{ transform: `rotate(${(1 - g) * 40}deg) scale(${0.8 + 0.2 * g})` }}>
          <A3 {...O16} size={560} glow={0.3} />
        </div>
      </Frame>
    );
  },

  // ── B04 · Phần 3: Đồng vị ──────────────────────────────
  "B04-1": () => {
    const show = useIn();
    const slide = useSlide();
    const cue = useCue();
    return (
      <Frame tag="Phần 3 · Đồng vị" note drift style={{ flexDirection: "column", gap: 16 }}>
        <div style={{ ...txt(72), ...show(0.1) }}>Hydrogen có ba loại nguyên tử</div>
        <div style={{ flex: 1, display: "flex", ...slide(cue(2), 300) }}>
          <HRow n={[0, 0, 0]} label={() => <div style={txt(64, C.hi)}>?</div>} />
        </div>
      </Frame>
    );
  },
  "B04-3": () => {
    const w = useWave();
    const show = useIn();
    const g = 0.5 + 0.5 * w(1.2);
    return (
      <Frame note drift style={{ flexDirection: "column", gap: 16 }}>
        <div style={{ ...txt(64), ...show(0.1) }}>Cả ba: 1 proton, 1 electron</div>
        <HRow n={[0, 0, 0]} glow={[g, g, g]} label={() => <div style={{ ...txt(48, C.ink, 400), ...show(0.4) }}>1 p · 1 e</div>} />
      </Frame>
    );
  },
  "B04-4": () => {
    const show = useIn();
    const pop = usePop();
    return (
      <Frame note drift style={{ flexDirection: "column", gap: 16 }}>
        <div style={{ ...txt(64), ...show(0.1) }}>Loại 1: không có neutron</div>
        <HRow
          n={[0, 0, 0]}
          focus={0}
          label={(i) =>
            i === 0 ? (
              <>
                <div style={{ ...txt(80, C.hi), transform: `scale(${pop(0.6)})`, ...show(0.6) }}>¹H</div>
                <div style={{ ...txt(40, C.ink, 400), ...show(1) }}>0 n · A = 1</div>
              </>
            ) : null
          }
        />
      </Frame>
    );
  },
  "B04-5": () => {
    const k = useTween();
    const show = useIn();
    const t = useT();
    const flash = useFlash();
    const at = 1.2;
    return (
      <Frame note drift style={{ flexDirection: "column", gap: 16 }}>
        <div style={{ ...txt(64), ...show(0.1) }}>Loại 2: 1 neutron</div>
        <HRow
          n={[0, t >= at ? 1 : 0, 0]}
          focus={1}
          glow={[0, flash(at), 0]}
          fly={{ i: 1, v: k(0.3, at, 0, 1, ease.inOut), count: 1 }}
          label={(i) =>
            i === 0 ? (
              <div style={txt(56, C.hi)}>¹H</div>
            ) : i === 1 ? (
              <>
                <div style={{ ...txt(80, C.hi), ...show(at) }}>²H</div>
                <div style={{ ...txt(40, C.ink, 400), ...show(at + 0.8) }}>deuterium · A = 2</div>
              </>
            ) : null
          }
        />
      </Frame>
    );
  },
  "B04-6": () => {
    const k = useTween();
    const show = useIn();
    const t = useT();
    const flash = useFlash();
    const at = 1.2;
    return (
      <Frame note drift style={{ flexDirection: "column", gap: 16 }}>
        <div style={{ ...txt(64), ...show(0.1) }}>Loại 3: 2 neutron</div>
        <HRow
          n={[0, 1, t >= at ? 2 : 0]}
          focus={2}
          glow={[0, 0, flash(at)]}
          fly={{ i: 2, v: k(0.3, at, 0, 1, ease.inOut), count: 2 }}
          label={(i) =>
            i < 2 ? (
              <div style={txt(56, C.hi)}>{H_SYM[i]}</div>
            ) : (
              <>
                <div style={{ ...txt(80, C.hi), ...show(at) }}>³H</div>
                <div style={{ ...txt(40, C.ink, 400), ...show(at + 0.8) }}>tritium · A = 3</div>
              </>
            )
          }
        />
      </Frame>
    );
  },
  // Ba dòng so sánh: p giống (xanh), n và A khác (vàng).
  "B04-7": () => {
    const show = useIn();
    const slide = useSlide();
    const pop = usePop();
    const cue = useCue();
    const rows = [
      { l: "proton", v: ["1", "1", "1"], c: C.e, tag: "giống", at: cue(7, 0.45) },
      { l: "neutron", v: ["0", "1", "2"], c: C.hi, tag: "khác", at: cue(7, 0.65) },
      { l: "số khối A", v: ["1", "2", "3"], c: C.hi, tag: "khác", at: cue(7, 0.85) },
    ];
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ ...txt(96, C.hi), transform: `scale(${pop(cue(7, 0.3), 1.4)})`, ...show(cue(7, 0.3)) }}>Đồng vị</div>
          <div style={{ ...txt(48, C.ink, 400), ...show(cue(7, 0.4)) }}>cùng số p, khác số n → khác A</div>
        </div>
        <div style={{ display: "flex", gap: 32, ...show(0) }}>
          <div style={{ width: 360 }} />
          {H_SYM.map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={txt(64, C.hi)}>{s}</div>
              <div style={txt(32, C.ink, 400)}>{H_NAME[i]}</div>
            </div>
          ))}
          <div style={{ width: 200 }} />
        </div>
        {rows.map((r) => (
          <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 32, borderTop: `2px solid ${C.line}`, paddingTop: 24, ...slide(r.at, -120) }}>
            <div style={{ width: 360, ...txt(48, C.ink, 400) }}>{r.l}</div>
            {r.v.map((v, i) => (
              <div key={i} style={{ flex: 1, ...txt(72, r.c) }}>
                {v}
              </div>
            ))}
            <div style={{ width: 200 }}>
              <Pill color={r.c} style={{ height: 56, justifyContent: "center" }}>
                {r.tag}
              </Pill>
            </div>
          </div>
        ))}
      </Frame>
    );
  },
  // Ba thẻ bay chồng vào ô H.
  "B04-8": () => {
    const k = useTween();
    const show = useIn();
    const pop = usePop();
    const fly = k(0.8, 2, 0, 1, ease.inOut);
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, ...show(0.1) }}>
          <div style={txt(72, C.hi)}>đồng vị = cùng vị trí</div>
          <div style={txt(48, C.ink, 400)}>chung một ô trong bảng tuần hoàn</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          <div style={{ transform: `scale(${pop(2, 1.08)})`, transformOrigin: "0 0" }}>
            <PTable s={58} hl={{ 1: k(1.8, 2.2) }} dim={0.4} />
          </div>
          <Col gap={20} style={{ flex: "none" }}>
            {H_SYM.map((s, i) => (
              <div
                key={s}
                style={{
                  ...txt(72, C.hi),
                  padding: "8px 28px",
                  borderRadius: 16,
                  border: `3px solid ${C.hi}`,
                  opacity: 1 - k(1.8 + i * 0.05, 2.1),
                  transform: `translate(${-fly * (1100 + i * 10)}px, ${-fly * (200 + i * 110)}px) scale(${1 - 0.7 * fly})`,
                }}
              >
                {s}
              </div>
            ))}
          </Col>
        </div>
      </Frame>
    );
  },
  // Ba đồng vị ghép với oxygen theo một kiểu.
  "B04-9": () => {
    const k = useTween();
    const show = useIn();
    const j = k(1, 2.2, 0, 1, ease.out);
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ display: "flex", gap: 80, justifyContent: "center" }}>
          {H_SYM.map((s, i) => (
            <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, ...show(i * 0.15) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 120 * (1 - j) }}>
                <Ball color={C.ink} size={80 + i * 14} />
                <Ball color={O_COLOR} size={170} />
                <Ball color={C.ink} size={80 + i * 14} />
              </div>
              <div style={txt(56, C.hi)}>
                {s} + O
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div style={{ ...txt(56), ...show(2.4) }}>Cùng số electron → tính chất hoá học gần như giống nhau</div>
        </div>
      </Frame>
    );
  },
  // Hàng ¹²C ¹³C ¹⁴C, ¹⁴C nhấp nháy, mảnh gỗ cổ.
  "B04-10": () => {
    const show = useIn();
    const slide = useSlide();
    const cue = useCue();
    const w = useWave();
    const k = useTween();
    const ns = [6, 7, 8];
    return (
      <Frame note drift style={{ flexDirection: "column", gap: 16 }}>
        <div style={{ ...txt(64), ...show(0.1) }}>Phần lớn nguyên tố có nhiều đồng vị</div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
          {ns.map((n, i) => (
            <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, ...slide(cue(11, 0.12 + i * 0.12), 260) }}>
              <A3 p={6} n={n} e={6} size={400} glow={i === 2 ? (0.5 + 0.5 * w(2)) * k(cue(11, 0.6), cue(11, 0.6) + dur.base) : 0} />
              <div style={txt(72, C.hi)}>{["¹²C", "¹³C", "¹⁴C"][i]}</div>
              <div style={{ ...txt(36, C.ink, 400), minHeight: 44 }}>{i === 2 ? "phóng xạ, rất ít" : "bền"}</div>
            </div>
          ))}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, ...show(cue(11, 0.8)) }}>
            <svg viewBox="0 0 260 160" width={260} height={160} style={{ transform: `rotate(${4 * w(0.3)}deg)` }}>
              <path d="M 10 40 Q 30 10 120 20 L 240 30 Q 255 80 235 130 L 30 145 Q 5 100 10 40 Z" fill="#7a5a3a" stroke={C.ink} strokeWidth={3} />
              {[20, 40, 60].map((r) => (
                <ellipse key={r} cx={80} cy={85} rx={r * 0.9} ry={r * 0.5} fill="none" stroke="#a57b52" strokeWidth={3} />
              ))}
            </svg>
            <div style={txt(36, C.ink, 400)}>¹⁴C: đo tuổi cổ vật</div>
          </div>
        </div>
      </Frame>
    );
  },

  // ── B05 · Cách đọc đồng vị ─────────────────────────────
  // Câu hỏi rồi khung công thức có viền chạy.
  "B05-1": () => {
    const show = useIn();
    const cue = useCue();
    const k = useTween();
    const t = useT();
    const c2 = cue(2);
    const v = k(c2, c2 + dur.slow, 0, 1, ease.pop);
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 56 }}>
        <div style={{ ...txt(72, C.ink, 400), ...show(0.1) }}>Đọc tên một đồng vị thế nào?</div>
        <div style={{ display: "grid", opacity: Math.min(1, v * 2), transform: `scale(${0.85 + 0.15 * v})` }}>
          <div style={{ gridArea: "1 / 1", padding: "44px 80px", ...txt(110) }}>
            Tên nguyên tố <span style={{ color: C.hi }}>+ số khối</span>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ gridArea: "1 / 1", width: "100%", height: "100%", overflow: "visible", contain: "size" }}>
            <rect x={0} y={0} width={100} height={100} rx={6} fill="none" stroke={C.hi} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="0.7 0.3" strokeDashoffset={-t * 0.25} />
          </svg>
        </div>
      </Frame>
    );
  },
  // ³⁵₁₇Cl = Cl-35 = ³⁵Cl, chữ đọc gõ ra.
  "B05-3": () => {
    const k = useTween();
    const show = useIn();
    const cue = useCue();
    const say = "“clo ba mươi lăm”";
    const typed = say.slice(0, Math.round(k(0.6, 2, 0, say.length, (x) => x)));
    const a2 = cue(3, 0.45);
    const a3 = cue(3, 0.8);
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div style={show(0, 60)}>
            <Sym a="35" z="17" x="Cl" size={240} />
          </div>
          <div style={{ ...txt(120, C.ink, 400), ...show(a2) }}>=</div>
          <div style={{ ...txt(160), ...show(a2 + 0.1, 80) }}>
            Cl-<span style={{ color: C.hi }}>35</span>
          </div>
          <div style={{ ...txt(120, C.ink, 400), ...show(a3) }}>=</div>
          <div style={{ display: "flex", alignItems: "flex-start", ...show(a3 + 0.1, 80) }}>
            <div style={txt(100, C.hi)}>35</div>
            <div style={txt(200)}>Cl</div>
          </div>
        </div>
        <div style={{ ...txt(80, C.hi), minHeight: 100 }}>{typed}</div>
      </Frame>
    );
  },
  // Số 17 rơi xuống mờ dần; chữ Cl đã cho biết Z.
  "B05-4": () => {
    const k = useTween();
    const show = useIn();
    const d = k(0.3, 1.4, 0, 1, ease.in);
    const g = k(1.6, 2.1);
    return (
      <Frame drift style={{ justifyContent: "center", gap: 120 }}>
        <Sym a="35" z="17" x="Cl" size={300} zStyle={{ opacity: 1 - 0.8 * d, transform: `translateY(${d * 160}px) rotate(${d * 25}deg)` }} xStyle={{ textShadow: `0 0 ${40 * g}px ${C.hi}`, color: g > 0.5 ? C.hi : C.ink }} />
        <Col gap={32} style={{ flex: "none", width: 760 }}>
          <div style={{ ...txt(56), ...show(0.3) }}>Thường bỏ Z</div>
          <div style={{ ...txt(56, C.hi), ...show(1.6) }}>vì chữ Cl đã cho biết</div>
          <div style={{ ...txt(96, C.p), ...show(2.1) }}>Z = 17</div>
        </Col>
      </Frame>
    );
  },
  // carbon-14: tra bảng ra Z = 6, đếm p, e, n.
  "B05-5": () => {
    const k = useTween();
    const show = useIn();
    const slide = useSlide();
    const cue = useCue();
    const s = cue(6);
    const split = k(cue(6, 0.12), cue(6, 0.22), 0, 1, ease.inOut);
    const zAt = cue(6, 0.28);
    const peAt = cue(6, 0.42);
    const nAt = cue(6, 0.75);
    return (
      <Frame drift>
        <Col gap={36}>
          <div style={{ ...txt(48, C.ink, 400), ...show(0) }}>Đi ngược lại: nghe tên → đếm hạt</div>
          <div style={{ display: "flex", gap: 20 + 80 * split, ...show(s, 60) }}>
            <div style={{ ...txt(110), transform: `translateY(${split * 20}px)` }}>carbon</div>
            <div style={{ ...txt(110, C.hi), transform: `translateY(${-split * 20}px)` }}>14</div>
          </div>
          <div style={show(zAt - 0.4)}>
            <PTable s={30} hl={{ 6: k(zAt, zAt + 0.4) }} dim={0.5} />
          </div>
        </Col>
        <Col gap={28} style={{ flex: "none", width: 640 }}>
          <div style={{ ...txt(72, C.p), ...slide(zAt + 0.2, 120) }}>Z = 6</div>
          <Counter label="proton" value={Math.round(k(peAt, peAt + 0.8, 0, 6))} color={C.p} style={slide(peAt, 120)} />
          <Counter label="electron" value={Math.round(k(peAt + 0.3, peAt + 1.1, 0, 6))} color={C.e} style={slide(peAt + 0.3, 120)} />
          <div style={{ display: "flex", alignItems: "center", gap: 28, ...slide(nAt - 0.6, 120) }}>
            <Counter label="neutron" value={Math.round(k(nAt, nAt + 0.8, 0, 8))} color={C.n} />
            <div style={txt(44, C.hi)}>14 − 6</div>
          </div>
        </Col>
      </Frame>
    );
  },
  // ¹²C và ¹⁴C: hai neutron thừa sáng và nảy.
  "B05-7": () => {
    const show = useIn();
    const cue = useCue();
    const pop = usePop();
    const w = useWave();
    const k = useTween();
    const c8 = cue(8);
    return (
      <Frame note drift style={{ justifyContent: "center", gap: 80 }}>
        {[6, 8].map((n, i) => (
          <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, ...show(i * 0.3) }}>
            <A3 p={6} n={n} e={0} size={560} zoom={1.7} hiN={i ? 2 : 0} glow={i ? k(c8, c8 + dur.base) * (0.5 + 0.5 * w(1.5)) : 0} />
            <div style={txt(80, C.hi)}>{i ? "¹⁴C" : "¹²C"}</div>
            <div style={txt(44, C.ink, 400)}>6 p · {n} n</div>
          </div>
        ))}
        <div style={{ ...txt(110, C.hi), transform: `scale(${pop(c8 + 0.2, 1.5)})`, ...show(c8 + 0.2) }}>+2 n</div>
      </Frame>
    );
  },
  // Bẫy: ¹⁴C và ¹⁴N cùng A, khác Z.
  "B05-9": () => {
    const k = useTween();
    const show = useIn();
    const cue = useCue();
    const red = k(cue(9, 0.55), cue(9, 0.65));
    const zs: CSSProperties = { transform: `scale(${1 + 0.25 * red})`, textShadow: `0 0 ${30 * red}px ${C.p}` };
    return (
      <Frame tag="Bẫy hay gặp" drift style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 120 }}>
          <div style={show(0.1, 60)}>
            <Sym a="14" z="6" x="C" size={260} zStyle={zs} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, ...show(cue(9, 0.3)) }}>
            <div style={txt(56, C.hi)}>A = A</div>
            <div style={txt(56, C.p)}>Z ≠ Z</div>
          </div>
          <div style={show(0.5, 60)}>
            <Sym a="14" z="7" x="N" size={260} zStyle={zs} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32, ...show(cue(9, 0.6)) }}>
          <div style={txt(64)}>khác số proton →</div>
          <Strike v={k(cue(9, 0.7), cue(9, 0.85))}>
            <div style={txt(72, C.hi)}>đồng vị</div>
          </Strike>
        </div>
      </Frame>
    );
  },
  "B05-10": () => {
    const k = useTween();
    const v = k(0, 0.5, 0, 1, ease.pop);
    return (
      <Frame drift style={{ justifyContent: "center" }}>
        <div style={{ padding: "40px 80px", borderRadius: 32, border: `6px solid ${C.hi}`, ...txt(100), opacity: Math.min(1, v * 2), transform: `scale(${1.8 - 0.8 * v}) rotate(${(1 - v) * -6}deg)` }}>
          Đồng vị phải cùng nguyên tố
        </div>
      </Frame>
    );
  },

  // ── B06 · Phần 4: Nguyên tử khối ───────────────────────
  // Cân: quả cân 1 amu rơi vào tới khi thăng bằng.
  "B06-1": () => {
    const k = useTween();
    const show = useIn();
    const N = 12;
    const cnt = Math.floor(k(1.4, 4.4, 0, N, (x) => x));
    return (
      <Frame tag="Phần 4 · Nguyên tử khối" drift>
        <Col gap={32}>
          <div style={{ ...txt(72), ...show(0.1) }}>Nguyên tử khối</div>
          <div style={{ ...txt(48, C.ink, 400), ...show(0.6) }}>khối lượng tương đối của nguyên tử:</div>
          <div style={{ ...txt(56, C.hi), ...show(1.2) }}>nặng gấp bao nhiêu lần 1 amu</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20, ...show(1.4) }}>
            <div style={{ ...txt(120, C.hi), fontVariantNumeric: "tabular-nums" }}>{cnt}</div>
            <div style={txt(48, C.ink, 400)}>lần (¹²C → 12)</div>
          </div>
        </Col>
        <Balance
          width={760}
          tilt={-14 + (14 * cnt) / N}
          left={
            <g>
              <circle cx={0} cy={-34} r={30} fill={C.p} />
              <circle cx={-16} cy={-30} r={18} fill={C.n} />
              <text x={0} y={70} textAnchor="middle" fill={C.ink} style={{ font: `700 36px ${FONT}` }}>
                ¹²C
              </text>
            </g>
          }
          right={
            <g>
              {Array.from({ length: cnt }, (_, i) => (
                <rect key={i} x={-66 + (i % 4) * 34} y={-26 - Math.floor(i / 4) * 26} width={30} height={22} rx={4} fill={C.hi} />
              ))}
              <text x={0} y={70} textAnchor="middle" fill={C.ink} style={{ font: `400 32px ${FONT}` }}>
                1 amu
              </text>
            </g>
          }
        />
      </Frame>
    );
  },
  // Hạt nhân tách: p ≈ 1, n ≈ 1, e ≈ 0 → nguyên tử khối ≈ A.
  "B06-2": () => {
    const k = useTween();
    const show = useIn();
    const slide = useSlide();
    const cue = useCue();
    return (
      <Frame note drift>
        <A3 p={6} n={6} e={6} size={640} zoom={1 + k(0.2, 1.4, 0, 1.2, ease.inOut)} split={k(0.6, 1.6, 0, 1, ease.inOut)} eShown={Math.round(6 - k(cue(2, 0.45), cue(2, 0.6), 0, 6))} />
        <Col gap={28}>
          <div style={{ display: "flex", gap: 24, alignItems: "center", ...slide(cue(2, 0.1), 120) }}>
            <Ball color={C.p} size={56} />
            <div style={txt(60)}>proton ≈ 1 amu</div>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center", ...slide(cue(2, 0.25), 120) }}>
            <Ball color={C.n} size={56} />
            <div style={txt(60)}>neutron ≈ 1 amu</div>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center", ...slide(cue(2, 0.45), 120) }}>
            <Ball color={C.e} size={40} />
            <div style={txt(60, C.ink, 400)}>electron ≈ 0</div>
          </div>
          <div style={show(cue(2, 0.75))}>
            <Formula at={cue(2, 0.75)} size={84}>
              Nguyên tử khối ≈ A
            </Formula>
          </div>
        </Col>
      </Frame>
    );
  },
  // Cl-35 và Cl-37, số lăn lên.
  "B06-3": () => {
    const k = useTween();
    const show = useIn();
    const cue = useCue();
    const two = [
      { n: 18, a: 35, at: 0.4 },
      { n: 20, a: 37, at: cue(3, 0.55) },
    ];
    return (
      <Frame note drift style={{ justifyContent: "center", gap: 120 }}>
        {two.map((x) => (
          <div key={x.a} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, ...show(x.at - 0.3, 60) }}>
            <A3 p={17} n={x.n} e={17} size={520} />
            <div style={txt(72, C.hi)}>Cl-{x.a}</div>
            <div style={{ ...txt(64), fontVariantNumeric: "tabular-nums" }}>≈ {Math.round(k(x.at, x.at + 1.2, 0, x.a))}</div>
          </div>
        ))}
      </Frame>
    );
  },
  // Lưới 100 nguyên tử: 75 Cl-35, 25 Cl-37.
  "B06-4": () => {
    const k = useTween();
    const show = useIn();
    const cue = useCue();
    const a = cue(4, 0.3);
    const b = cue(4, 0.95);
    const shown = (i: number) => k(a + (i * (b - a)) / 100, a + (i * (b - a)) / 100 + 0.3);
    let n35 = 0;
    let n37 = 0;
    for (let i = 0; i < 100; i++) if (shown(i) > 0.5) { if (is37(i)) n37++; else n35++; }
    return (
      <Frame drift>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, width: 10 * 62 + 9 * 14, flex: "none" }}>
          {Array.from({ length: 100 }, (_, i) => (
            <Ball key={i} color={is37(i) ? C.hi : C.e} size={62} style={{ opacity: shown(i), transform: `translateY(${(1 - shown(i)) * -80}px)` }} />
          ))}
        </div>
        <Col gap={36}>
          <div style={{ ...txt(56), ...show(0.1) }}>Clo tự nhiên: hỗn hợp</div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, ...show(a) }}>
            <Ball color={C.e} size={60} />
            <div style={{ ...txt(96, C.e), fontVariantNumeric: "tabular-nums", minWidth: 140 }}>{n35}</div>
            <div style={txt(52)}>Cl-35</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, ...show(a + 0.3) }}>
            <Ball color={C.hi} size={60} />
            <div style={{ ...txt(96, C.hi), fontVariantNumeric: "tabular-nums", minWidth: 140 }}>{n37}</div>
            <div style={txt(52)}>Cl-37</div>
          </div>
          <div style={{ ...txt(32, C.ink, 400), ...show(b) }}>Chính xác: 75,76% và 24,24% (IUPAC)</div>
        </Col>
      </Frame>
    );
  },
  // Phép tính hiện theo lời, kim đo dừng ở 35,5.
  "B06-5": () => {
    const k = useTween();
    const show = useIn();
    const pop = usePop();
    const cue = useCue();
    const at = [cue(5, 0.25), cue(5, 0.5), cue(5, 0.72), cue(5, 0.85)];
    const val = k(at[3], at[3] + 1.2, 37, 35.5, ease.out);
    const x = (v: number) => 100 + ((v - 35) / 2) * 900;
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 56 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, ...txt(84) }}>
          <div style={show(at[0])}>(35 × 75</div>
          <div style={show(at[1])}>+ 37 × 25)</div>
          <div style={show(at[2])}>: 100</div>
          <div style={{ color: C.hi, transform: `scale(${pop(at[3], 1.4)})`, ...show(at[3]) }}>= 35,5</div>
        </div>
        <svg viewBox="0 0 1100 220" width={1300} height={260} style={show(0.2)}>
          <line x1={100} y1={120} x2={1000} y2={120} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
          {[35, 36, 37].map((v) => (
            <g key={v}>
              <line x1={x(v)} y1={100} x2={x(v)} y2={140} stroke={C.ink} strokeWidth={4} />
              <text x={x(v)} y={200} textAnchor="middle" fill={C.ink} style={{ font: `700 48px ${FONT}` }}>
                {v}
              </text>
            </g>
          ))}
          <g transform={`translate(${x(val)} 0)`}>
            <path d="M -22 40 L 22 40 L 0 100 Z" fill={C.hi} />
            <text x={0} y={30} textAnchor="middle" fill={C.hi} style={{ font: `700 44px ${FONT}` }}>
              {fmt(val, 1)}
            </text>
          </g>
        </svg>
        <div style={{ ...txt(44, C.ink, 400), ...show(at[3] + 0.8) }}>gần 35 hơn, vì Cl-35 nhiều hơn</div>
      </Frame>
    );
  },
  // Ô Cl của hook bay về, 35,5 khớp vào, dấu hỏi tan.
  "B06-6": () => {
    const k = useTween();
    const show = useIn();
    const pop = usePop();
    const v = k(0, 1, 0, 1, ease.out);
    return (
      <Frame drift>
        <div style={{ transform: `translate(${(1 - v) * 700}px, ${(1 - v) * -200}px) scale(${0.6 + 0.4 * v})` }}>
          <Tile z={17} sym="Cl" name="chlorine (clo)" size={460} mass={<span style={{ display: "inline-block", transform: `scale(${pop(1.1, 1.4)})` }}>35,5{k(1, 1.5) < 1 ? <span style={{ opacity: 1 - k(1, 1.5) }}> ?</span> : null}</span>} />
        </div>
        <Col gap={32}>
          <div style={{ ...txt(84, C.hi), ...show(1.1) }}>Nguyên tử khối trung bình</div>
          <div style={{ ...txt(52), ...show(1.6) }}>là con số trong bảng tuần hoàn</div>
        </Col>
      </Frame>
    );
  },
  // Đám đông nguyên tử 35 và 37 trôi, không hạt nào 35,5.
  "B06-7": () => {
    const show = useIn();
    const w = useWave();
    return (
      <Frame drift style={{ flexDirection: "column", justifyContent: "center", gap: 40 }}>
        <div style={{ display: "flex", justifyContent: "center", transform: `translateY(${8 * w(0.5)}px)`, ...show(0.8) }}>
          <Pill style={{ height: 80, ...txt(52, C.hi) }}>trung bình cả đám đông: 35,5</Pill>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 28, justifyContent: "center", width: 1500, alignSelf: "center" }}>
          {Array.from({ length: 22 }, (_, i) => {
            const b = i % 4 === 1;
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transform: `translate(${14 * w(0.3, i)}px, ${12 * w(0.4, i * 1.7)}px)`, ...show(i * 0.03) }}>
                <Ball color={b ? C.hi : C.e} size={110} />
                <div style={txt(36, b ? C.hi : C.e)}>{b ? 37 : 35}</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...txt(56), alignSelf: "center", ...show(0.3) }}>Không nguyên tử clo nào nặng 35,5</div>
      </Frame>
    );
  },

  // ── B07 · Tóm tắt và thử ngay ──────────────────────────
  "B07-1": () => {
    const show = useIn();
    const cue = useCue();
    return (
      <Frame tag="Tóm lại" drift style={{ flexDirection: "column", alignItems: "stretch" }}>
        <div style={{ flex: 1, display: "flex", ...show(0) }}>
          <Summary upto={1} at={cue(2)} />
        </div>
      </Frame>
    );
  },
  "B07-3": () => (
    <Frame tag="Tóm lại" drift style={{ flexDirection: "column", alignItems: "stretch" }}>
      <Summary upto={2} at={0.1} />
    </Frame>
  ),
  "B07-4": () => (
    <Frame tag="Tóm lại" drift style={{ flexDirection: "column", alignItems: "stretch" }}>
      <Summary upto={3} at={0.1} />
    </Frame>
  ),
  "B07-5": () => (
    <Frame tag="Tóm lại" drift style={{ flexDirection: "column", alignItems: "stretch" }}>
      <Summary upto={4} at={0.1} />
    </Frame>
  ),
  // Câu đố: oxygen-18, hạt nhân bị che.
  "B07-6": () => {
    const show = useIn();
    const slide = useSlide();
    const w = useWave();
    const cue = useCue();
    const q = cue(6, 0.4);
    return (
      <Frame tag="Thử ngay" note drift>
        <Col gap={40}>
          <div style={{ ...txt(110, C.hi), ...show(0.2) }}>Oxygen-18</div>
          {["p", "n", "e"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 28, ...slide(q + i * 0.5, -160) }}>
              <Ball color={[C.p, C.n, C.e][i]} size={60} />
              <div style={{ ...txt(96, C.hi), transform: `scale(${1 + 0.08 * w(1.5, i)})` }}>?</div>
              <div style={txt(56)}>{["proton", "neutron", "electron"][i]}</div>
            </div>
          ))}
        </Col>
        <div style={{ display: "grid", placeItems: "center" }}>
          <div style={{ gridArea: "1 / 1" }}>
            <A3 p={8} n={10} e={8} size={640} />
          </div>
          <div style={{ gridArea: "1 / 1", width: 180, height: 180, borderRadius: "50%", background: C.card, border: `4px solid ${C.hi}`, display: "flex", alignItems: "center", justifyContent: "center", ...txt(120, C.hi), transform: `scale(${1 + 0.06 * w(1)})` }}>
            ?
          </div>
        </div>
      </Frame>
    );
  },
  // Lời kêu gọi + đồng hồ đếm ngược 5 giây sau câu cuối.
  "B07-7": () => {
    const show = useIn();
    const k = useTween();
    const t = useT();
    const len = useLen();
    const cue = useCue();
    const c0 = len - 5;
    const left = Math.max(0, Math.min(5, Math.ceil(5 - (t - c0))));
    const v = k(c0, len, 0, 1, (x) => x);
    return (
      <Frame drift style={{ justifyContent: "center", gap: 120 }}>
        <Col gap={36} style={{ flex: "none" }}>
          <div style={{ ...txt(84), ...show(0.1) }}>Viết đáp án vào bình luận</div>
          <div style={{ ...txt(56, C.hi), ...show(cue(7, 0.55)) }}>Theo dõi để học tiếp Hoá 10</div>
          <div style={{ ...txt(40, C.ink, 400), ...show(1.2) }}>Oxygen-18: ? p · ? n · ? e</div>
        </Col>
        <div style={{ display: "grid", placeItems: "center", ...show(c0 - 0.3) }}>
          <svg viewBox="0 0 200 200" width={320} height={320} style={{ gridArea: "1 / 1", transform: "rotate(-90deg)" }}>
            <circle cx={100} cy={100} r={88} fill="none" stroke={C.line} strokeWidth={10} />
            <circle cx={100} cy={100} r={88} fill="none" stroke={C.hi} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={v} />
          </svg>
          <div style={{ gridArea: "1 / 1", ...txt(140, C.hi), fontVariantNumeric: "tabular-nums" }}>{left}</div>
        </div>
      </Frame>
    );
  },
};
