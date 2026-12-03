// Cảnh của video 0001 thành phần nguyên tử. SCENES["<cụm>-<câu bắt đầu>"] khớp beats.ts; Video.tsx (shared/beatVideo) bọc BeatCtx để cảnh biết lúc từng câu bắt đầu.
// Màu, khung, chữ, mô hình nguyên tử 3D, cân: shared/hoa.tsx.
// Bố cục: khung flex + gap cố định, absolute chỉ cho lớp nền phủ cả khung. Chuyển động bằng transform.
// Màu quy ước của video (SPEC): proton đỏ, neutron xám, electron xanh, nhấn vàng. Nền, chữ lấy từ shared/shots/chung.
// Mô hình nguyên tử chỉ minh hoạ, không theo tỉ lệ: mọi cảnh có Atom hiện dòng ghi chú (research.md).
import { type FC } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { dur, ease, useTween } from "../../../shared/motion";
import { Atom, Balance, Ball, C, Card, FONT, Formula, Frame, Key, Pill, txt, useCue, useIn, useLen } from "../../../shared/hoa";

// ── Sân bóng (SVG, đơn vị dm: 105 × 68 m) ────────────────
// viewBox căn tâm sân để phóng to quanh viên bi. Vòng xanh = nguyên tử bao cả sân.
const Field: FC<{ size: number; zoom: number; ring: number; marble: number; dim?: number; ruler?: number }> = ({
  size,
  zoom,
  ring,
  marble,
  dim = 0,
  ruler = 0,
}) => (
  <div style={{ width: size, height: size, flex: "none", overflow: "hidden", borderRadius: 24 }}>
    <svg viewBox="-135 -320 1320 1320" width={size} height={size} style={{ transform: `scale(${zoom})` }}>
      <g opacity={1 - 0.75 * dim}>
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={i * 105} y={0} width={105} height={680} fill={i % 2 ? "#1f6b3a" : "#23783f"} />
        ))}
        <g fill="none" stroke="white" strokeWidth={4} opacity={0.85}>
          <rect x={0} y={0} width={1050} height={680} />
          <line x1={525} y1={0} x2={525} y2={680} />
          <circle cx={525} cy={340} r={91.5} />
          <rect x={0} y={138.5} width={165} height={403} />
          <rect x={885} y={138.5} width={165} height={403} />
          <rect x={0} y={248.5} width={55} height={183} />
          <rect x={995} y={248.5} width={55} height={183} />
        </g>
      </g>
      <circle cx={525} cy={340} r={640} fill="none" stroke={C.e} strokeWidth={6} strokeDasharray="18 14" opacity={ring} />
      <circle cx={525} cy={340} r={14} fill={C.hi} opacity={0.35 * marble} />
      <circle cx={525} cy={340} r={5} fill={C.hi} />
      {ruler > 0 ? (
        <g opacity={ruler} stroke={C.ink} strokeWidth={4} fill={C.ink}>
          <line x1={0} y1={740} x2={1050} y2={740} />
          <line x1={0} y1={720} x2={0} y2={760} />
          <line x1={1050} y1={720} x2={1050} y2={760} />
          <text x={525} y={820} textAnchor="middle" stroke="none" style={{ font: `700 64px ${FONT}` }}>
            100 m
          </text>
          <text x={545} y={300} stroke="none" style={{ font: `700 44px ${FONT}` }} fill={C.hi}>
            1 cm
          </text>
        </g>
      ) : null}
    </svg>
  </div>
);

// ── Dải mốc thời gian 1897 · 1911 · 1932 ────────────────
const MOC = [
  { y: "1897", who: "Thomson", what: "electron" },
  { y: "1911", who: "Rutherford", what: "hạt nhân" },
  { y: "1932", who: "Chadwick", what: "neutron" },
];
const Timeline: FC<{ active: number }> = ({ active }) => {
  const k = useTween();
  const v = active === 0 ? 1 : k(0, dur.base);
  return (
    <div style={{ display: "flex", gap: 24, width: "100%" }}>
      {MOC.map((m, i) => {
        const on = i === active ? v : i === active - 1 ? 1 - v : 0;
        const seen = i <= active;
        return (
          <div
            key={m.y}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: 20,
              padding: "18px 28px",
              borderRadius: 20,
              border: `3px solid color-mix(in srgb, ${C.hi} ${on * 100}%, ${C.line})`,
              opacity: seen ? 0.45 + 0.55 * on : 0.25,
            }}
          >
            <div style={txt(52, C.hi)}>{m.y}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={txt(30, C.ink, 400)}>{m.who}</div>
              <div style={txt(36)}>{m.what}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ── Ống tia âm cực (1897) ───────────────────────────────
const Tube: FC = () => {
  const k = useTween();
  const draw = k(0.4, 2.2, 0, 1, ease.inOut);
  return (
    <svg viewBox="0 0 1400 520" width={1400} height={520}>
      <rect x={40} y={140} width={1320} height={240} rx={120} fill="none" stroke={C.ink} strokeWidth={4} opacity={0.6} />
      <rect x={110} y={200} width={18} height={120} fill={C.e} />
      <text x={119} y={180} textAnchor="middle" fill={C.e} style={{ font: `700 56px ${FONT}` }}>
        −
      </text>
      <rect x={560} y={160} width={300} height={14} fill={C.p} />
      <text x={710} y={140} textAnchor="middle" fill={C.p} style={{ font: `700 56px ${FONT}` }}>
        +
      </text>
      <rect x={560} y={346} width={300} height={14} fill={C.e} />
      <text x={710} y={430} textAnchor="middle" fill={C.e} style={{ font: `700 56px ${FONT}` }}>
        −
      </text>
      <path
        d="M 130 260 L 560 260 Q 760 260 900 215 L 1280 150"
        fill="none"
        stroke={C.hi}
        strokeWidth={10}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
      <text x={700} y={510} textAnchor="middle" fill={C.ink} style={{ font: `400 40px ${FONT}` }}>
        Tia lệch về bản dương → hạt mang điện âm
      </text>
    </svg>
  );
};

// ── Lá vàng và hạt alpha (1911) ─────────────────────────
// Lá: một cột nguyên tử (vòng nhạt, hạt nhân là chấm). Phần lớn hạt alpha đi thẳng; tia trúng hạt nhân lệch hoặc bật ngược.
const FOIL_X = 760;
const ATOMS_Y = [70, 150, 230, 310, 390, 470, 550];
const TRACKS = [
  { y: 40, turn: 0 },
  { y: 110, turn: 0 },
  { y: 150, turn: -2.4 },
  { y: 190, turn: 0 },
  { y: 265, turn: 0 },
  { y: 310, turn: Math.PI },
  { y: 350, turn: 0 },
  { y: 430, turn: 0 },
  { y: 470, turn: 2.2 },
  { y: 510, turn: 0 },
  { y: 590, turn: 0 },
];
const Foil: FC<{ caption: string }> = ({ caption }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const SPEED = 700; // px/s
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <svg viewBox="0 0 1500 640" width={1500} height={640}>
        <rect x={0} y={250} width={120} height={120} rx={12} fill={C.card} stroke={C.line} strokeWidth={3} />
        <text x={60} y={320} textAnchor="middle" fill={C.ink} style={{ font: `700 44px ${FONT}` }}>
          α
        </text>
        {ATOMS_Y.map((y) => (
          <g key={y}>
            <circle cx={FOIL_X} cy={y} r={40} fill={`color-mix(in srgb, ${C.hi} 12%, transparent)`} stroke={C.hi} strokeWidth={2} opacity={0.7} />
            <circle cx={FOIL_X} cy={y} r={4} fill={C.hi} />
          </g>
        ))}
        {TRACKS.map((tr, i) =>
          [0, 1.4].map((phase) => {
            const life = ((t + i * 0.23 + phase) % 2.8) * SPEED;
            const hit = FOIL_X - 130;
            const x0 = 130;
            let x = x0 + life;
            let y = tr.y;
            if (tr.turn !== 0 && x > hit + 130) {
              const d = x - (hit + 130);
              x = FOIL_X + Math.cos(tr.turn) * d;
              y = tr.y + Math.sin(tr.turn) * d;
            }
            if (x > 1500 || x < -20 || y < -20 || y > 700) return null;
            return <circle key={`${i}-${phase}`} cx={x} cy={y} r={9} fill={tr.turn ? C.p : C.ink} />;
          }),
        )}
      </svg>
      <div style={txt(40, C.ink, 400)}>{caption}</div>
    </div>
  );
};

// ── Bảng ba loại hạt ────────────────────────────────────
const PARTS = [
  { name: "Proton", sym: "p", color: C.p },
  { name: "Neutron", sym: "n", color: C.n },
  { name: "Electron", sym: "e", color: C.e },
];
type Row = { label: string; vals: readonly string[]; at: readonly number[]; swap?: { vals: readonly string[]; at: number } };
const Table: FC<{ head: readonly number[]; rows: readonly Row[] }> = ({ head, rows }) => {
  const show = useIn();
  const k = useTween();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
      <div style={{ display: "flex", gap: 32 }}>
        <div style={{ width: 340, flex: "none" }} />
        {PARTS.map((p, i) => (
          <div key={p.sym} style={{ flex: 1, display: "flex", alignItems: "center", gap: 24, ...show(head[i]) }}>
            <Ball color={p.color} size={96} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={txt(48)}>{p.name}</div>
              <div style={txt(34, C.ink, 400)}>kí hiệu {p.sym}</div>
            </div>
          </div>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.label} style={{ display: "flex", gap: 32, alignItems: "center", borderTop: `2px solid ${C.line}`, paddingTop: 28 }}>
          <div style={{ width: 340, flex: "none", ...txt(40, C.ink, 400), ...show(Math.min(...r.at)) }}>{r.label}</div>
          {r.vals.map((v, i) => {
            // Hai giá trị chồng cùng một ô grid, mờ chéo khi đổi đơn vị.
            const sw = r.swap ? k(r.swap.at, r.swap.at + dur.base) : 0;
            return (
              <div key={i} style={{ flex: 1, display: "grid", ...show(r.at[i]) }}>
                <div style={{ gridArea: "1 / 1", ...txt(52, PARTS[i].color), opacity: 1 - sw }}>{v}</div>
                {r.swap ? <div style={{ gridArea: "1 / 1", ...txt(52, PARTS[i].color), opacity: sw }}>{r.swap.vals[i]}</div> : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ── Cảnh theo nhịp ──────────────────────────────────────
const Na = { p: 11, n: 12, e: 11 };
const Li = { p: 3, n: 4, e: 3 };

export const SCENES: Record<string, FC> = {
  // Hook: chữ hiện ngay khung đầu (không mờ vào), nguyên tử xoay bên phải.
  "B01-1": () => {
    const k = useTween();
    return (
      <Frame>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ ...txt(64, C.hi), letterSpacing: 4 }}>HOÁ HỌC LỚP 10</div>
          <div style={txt(112)}>Thành phần</div>
          <div style={txt(112)}>của nguyên tử</div>
        </div>
        <div style={{ transform: `scale(${k(0, 3, 0.9, 1.05, ease.inOut)})` }}>
          <Atom {...Li} size={820} />
        </div>
      </Frame>
    );
  },

  // Camera lùi từ viên bi ra cả sân; câu 3: viên bi sáng, cân nghiêng về hạt nhân.
  "B01-2": () => {
    const k = useTween();
    const cue = useCue();
    const z = Math.exp(k(0, 2.4, Math.log(22), 0, ease.inOut));
    const show = useIn();
    const c3 = cue(3);
    return (
      <Frame>
        <Field size={900} zoom={z} ring={k(1.8, 2.6)} marble={k(c3, c3 + dur.slow)} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <Key color={C.e} style={show(2.2)}>
            Nguyên tử ≈ sân bóng
          </Key>
          <Key color={C.hi} style={show(2.8)}>
            Hạt nhân ≈ viên bi
          </Key>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, ...show(c3) }}>
            <div style={txt(40, C.ink, 400)}>Khối lượng</div>
            <Balance
              tilt={k(c3 + 0.2, c3 + 1.2, 0, -14, ease.pop)}
              width={560}
              left={
                <g>
                  <circle cx={0} cy={-26} r={22} fill={C.hi} />
                  <text x={0} y={70} textAnchor="middle" fill={C.ink} style={{ font: `700 40px ${FONT}` }}>
                    hạt nhân
                  </text>
                </g>
              }
              right={
                <text x={0} y={70} textAnchor="middle" fill={C.ink} style={{ font: `400 40px ${FONT}` }}>
                  phần còn lại
                </text>
              }
            />
          </div>
        </div>
      </Frame>
    );
  },

  "B03-1": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame tag="Phần 1 · Thành phần nguyên tử" note>
        <Atom {...Li} size={860} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 48 }}>
          <div style={{ ...txt(72), ...show(0) }}>Nguyên tử gồm</div>
          <Card style={show(cue(2))}>
            <Key color={C.hi}>Hạt nhân (+)</Key>
            <div style={txt(38, C.ink, 400)}>ở giữa, rất nhỏ</div>
          </Card>
          <Card style={show(cue(3))}>
            <Key color={C.e}>Vỏ: electron (−)</Key>
            <div style={txt(38, C.ink, 400)}>bao quanh, chuyển động rất nhanh</div>
          </Card>
        </div>
      </Frame>
    );
  },

  "B03-4": () => (
    <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
      <Timeline active={0} />
      <Tube />
    </Frame>
  ),

  "B03-5": () => (
    <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 40 }}>
      <Timeline active={1} />
      <Foil caption="Vài hạt bật ngược → có hạt nhân nhỏ, nặng" />
    </Frame>
  ),

  // Hạt nhân tách proton, neutron; mốc 1932.
  "B03-6": () => {
    const k = useTween();
    const cue = useCue();
    const show = useIn();
    return (
      <Frame note style={{ flexDirection: "column", gap: 24 }}>
        <Timeline active={2} />
        <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", gap: 64, width: "100%" }}>
          <Atom {...Li} size={700} zoom={k(0, 1.5, 1, 2.6, ease.inOut)} split={k(cue(7), cue(7) + dur.slow, 0, 0.6, ease.inOut)} eShown={0} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
            <div style={{ ...txt(64), ...show(0.3) }}>Hạt nhân gồm</div>
            <Key color={C.p} style={show(0.8)}>
              proton
            </Key>
            <Key color={C.n} style={show(1.2)}>
              neutron
            </Key>
          </div>
        </div>
      </Frame>
    );
  },

  "B04-1": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 56 }}>
        <Table head={[cue(2), cue(3), cue(4)]} rows={[{ label: "Điện tích", vals: ["+1", "0", "−1"], at: [cue(2) + 0.6, cue(3) + 0.6, cue(4) + 0.6] }]} />
        <Card style={{ alignSelf: "stretch", alignItems: "center", ...show(cue(5)) }}>
          <div style={txt(52)}>1 đơn vị điện tích = 1,602 × 10⁻¹⁹ C</div>
        </Card>
      </Frame>
    );
  },

  // 3 proton, 3 electron: các cặp + − triệt tiêu → 0.
  "B04-6": () => {
    const k = useTween();
    const len = useLen();
    const show = useIn();
    const pair = k(1, 2.2, 0, 1, ease.inOut);
    return (
      <Frame note>
        <Atom {...Li} size={780} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
          <div style={{ display: "flex", gap: 40 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: Math.max(0, 40 * (1 - pair)) }}>
                <div style={txt(96, C.p)}>+</div>
                <div style={{ ...txt(96, C.e), opacity: 1 - 0.6 * k(2.2, 2.8) }}>−</div>
              </div>
            ))}
          </div>
          <div style={{ ...txt(110, C.hi), ...show(2.6) }}>= 0</div>
          <div style={show(Math.min(3.2, len - 1.5))}>
            <Formula at={Math.min(3.2, len - 1.5)} size={72}>
              Số p = Số e
            </Formula>
          </div>
        </div>
      </Frame>
    );
  },

  // Thang bậc độ lớn, kết ở nguyên tử 10⁻¹⁰ m.
  "B05-1": () => {
    const cue = useCue();
    const show = useIn();
    const items = [
      { what: "Sợi tóc", d: "10⁻⁴ m", size: 120 },
      { what: "Tế bào", d: "10⁻⁵ m", size: 80 },
      { what: "Virus", d: "10⁻⁷ m", size: 44 },
      { what: "Nguyên tử", d: "10⁻¹⁰ m", size: 16 },
    ];
    const at = [0.2, 0.8, 1.4, cue(2) + 0.4];
    return (
      <Frame tag="Phần 2 · Kích thước và khối lượng" style={{ gap: 32 }}>
        {items.map((it, i) => (
          <Card
            key={it.what}
            style={{ flex: 1, alignItems: "center", gap: 28, height: 520, justifyContent: "center", borderColor: i === 3 ? C.hi : C.line, ...show(at[i]) }}
          >
            <div style={{ height: 140, display: "flex", alignItems: "center" }}>
              <Ball color={i === 3 ? C.e : C.n} size={it.size} />
            </div>
            <div style={txt(44, C.ink, 400)}>{it.what}</div>
            <div style={txt(64, i === 3 ? C.hi : C.ink)}>≈ {it.d}</div>
          </Card>
        ))}
      </Frame>
    );
  },

  "B05-3": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ ...txt(84), ...show(0.4) }}>1 nm = 10⁻⁹ m</div>
        <div style={{ ...txt(84), ...show(cue(3) + 4.2) }}>1 Å = 10⁻¹⁰ m</div>
        <div style={show(cue(4))}>
          <Formula at={cue(4)} size={84}>
            Nguyên tử ≈ 1 Å
          </Formula>
        </div>
      </Frame>
    );
  },

  "B05-5": () => {
    const k = useTween();
    const show = useIn();
    return (
      <Frame note>
        <Atom {...Na} size={820} zoom={k(0.3, 2.4, 1, 3.2, ease.inOut)} glow={k(1.6, 2.6)} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ ...txt(44, C.ink, 400), ...show(0.4) }}>Đường kính hạt nhân</div>
          <div style={{ ...txt(88, C.hi), ...show(0.8) }}>≈ 10⁻¹⁴ m</div>
          <Card style={show(2.6)}>
            <div style={txt(48)}>nhỏ hơn nguyên tử</div>
            <div style={txt(72, C.hi)}>≈ 10.000 lần</div>
          </Card>
        </div>
      </Frame>
    );
  },

  "B05-6": () => {
    const k = useTween();
    const cue = useCue();
    const show = useIn();
    return (
      <Frame>
        <Field size={900} zoom={1} ring={1} marble={1} ruler={k(0.3, 1.1)} dim={k(cue(7), cue(7) + dur.slow)} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <Key color={C.hi} style={show(0.6)}>
            Hạt nhân: 1 cm
          </Key>
          <Key color={C.e} style={show(1.4)}>
            Nguyên tử: 100 m
          </Key>
          <div style={{ ...txt(72, C.hi), ...show(2.4) }}>× 10.000</div>
          <div style={{ ...txt(52), ...show(cue(7)) }}>Phần còn lại gần như trống</div>
        </div>
      </Frame>
    );
  },

  "B05-8": () => (
    <Frame style={{ justifyContent: "center" }}>
      <Foil caption="Hầu hết đi thẳng qua khoảng trống" />
    </Frame>
  ),

  "B06-1": () => {
    const cue = useCue();
    return (
      <Frame style={{ flexDirection: "column", justifyContent: "center" }}>
        <Table
          head={[0, 0, 0]}
          rows={[
            { label: "Điện tích", vals: ["+1", "0", "−1"], at: [0, 0, 0] },
            { label: "Khối lượng (kg)", vals: ["1,67 × 10⁻²⁷", "1,67 × 10⁻²⁷", "9,11 × 10⁻³¹"], at: [cue(2), cue(2) + 1.2, cue(2) + 1.8] },
          ]}
        />
      </Frame>
    );
  },

  // Thẻ amu rồi đổi hàng khối lượng sang amu (p, n ≈ 1; e chờ nhịp sau).
  "B06-3": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <Card style={{ alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: 48, ...show(cue(3) + 2) }}>
          <div style={txt(48, C.ink, 400)}>Đơn vị khối lượng nguyên tử</div>
          <div style={txt(64, C.hi)}>amu</div>
          <div style={{ ...txt(52), ...show(cue(4)) }}>1 amu = 1,66 × 10⁻²⁷ kg</div>
        </Card>
        <Table
          head={[0, 0, 0]}
          rows={[
            {
              label: "Khối lượng",
              vals: ["1,67 × 10⁻²⁷ kg", "1,67 × 10⁻²⁷ kg", "9,11 × 10⁻³¹ kg"],
              at: [0, 0, 0],
              swap: { vals: ["≈ 1 amu", "≈ 1 amu", "?"], at: cue(5) },
            },
          ]}
        />
      </Frame>
    );
  },

  // Cân 1 proton với electron đổ vào tới ≈ 1836 thì thăng bằng.
  "B06-6": () => {
    const k = useTween();
    const len = useLen();
    const show = useIn();
    const c = k(0.3, len - 1, 0, 1, ease.inOut);
    const count = Math.round(1836 * c);
    const dots = Math.round(40 * c);
    return (
      <Frame>
        <Balance
          tilt={-14 * (1 - c)}
          width={980}
          left={<circle cx={0} cy={-30} r={30} fill={C.p} />}
          right={
            <g>
              {Array.from({ length: dots }, (_, i) => (
                <circle key={i} cx={-60 + (i % 10) * 13} cy={-12 - Math.floor(i / 10) * 13} r={6} fill={C.e} />
              ))}
            </g>
          }
        />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <Key color={C.p}>1 proton</Key>
          <Key color={C.e}>{count.toLocaleString("vi-VN")} electron</Key>
          <Card style={show(0.6)}>
            <div style={txt(56, C.e)}>e ≈ 0,00055 amu</div>
            <div style={txt(40, C.ink, 400)}>nhẹ hơn proton ≈ 1836 lần</div>
          </Card>
        </div>
      </Frame>
    );
  },

  "B06-7": () => {
    const k = useTween();
    const show = useIn();
    return (
      <Frame note>
        <Atom {...Na} size={820} glow={k(0.4, 1.4)} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <Key color={C.hi} style={show(0.6)}>
            Hạt nhân ≈ toàn bộ khối lượng
          </Key>
          <div style={show(2.2)}>
            <Formula at={2.2} size={64}>
              m nguyên tử ≈ m hạt nhân
            </Formula>
          </div>
        </div>
      </Frame>
    );
  },

  "B07-1": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame tag="Phần 3 · Điện tích hạt nhân và số khối" note>
        <Atom {...Na} size={820} glow={0.6} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <Key color={C.p} style={show(0.3)}>
            Hạt nhân chứa proton
          </Key>
          <Card style={show(cue(2))}>
            <div style={txt(48)}>Z proton</div>
            <div style={txt(72, C.hi)}>→ điện tích Z+</div>
          </Card>
        </div>
      </Frame>
    );
  },

  "B07-3": () => (
    <Frame style={{ flexDirection: "column", justifyContent: "center" }}>
      <Formula at={0.2} sub="Z: số đơn vị điện tích hạt nhân">
        Z = số p = số e
      </Formula>
    </Frame>
  ),

  // Natri: proton sáng lần lượt tới 11, rồi 11 electron; ba nhãn ở câu 5.
  "B07-4": () => {
    const k = useTween();
    const cue = useCue();
    const show = useIn();
    const lit = Math.floor(k(0.3, cue(5) - 0.3, 0, 11, ease.inOut));
    const eShown = Math.floor(k(cue(5) - 0.3, cue(5) + 1.2, 0, 11));
    return (
      <Frame note>
        <Atom {...Na} size={820} lit={lit} eShown={eShown} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={txt(64)}>Natri (Na)</div>
          <div style={txt(56, C.p)}>{lit} proton</div>
          <div style={{ display: "flex", gap: 24, ...show(cue(5) + 0.4) }}>
            <Pill color={C.hi} style={{ fontSize: 52, padding: "12px 28px" }}>
              11+
            </Pill>
            <Pill color={C.p} style={{ fontSize: 52, padding: "12px 28px" }}>
              11 p
            </Pill>
            <Pill color={C.e} style={{ fontSize: 52, padding: "12px 28px" }}>
              11 e
            </Pill>
          </div>
        </div>
      </Frame>
    );
  },

  "B07-6": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ ...txt(64, C.p), ...show(0) }}>Bẫy hay gặp</div>
        <div style={{ display: "flex", gap: 48, alignSelf: "stretch" }}>
          <Card style={{ flex: 1, alignItems: "center", ...show(0.3) }}>
            <div style={txt(44, C.ink, 400)}>Điện tích hạt nhân</div>
            <div style={{ display: "flex", ...txt(140) }}>
              <div>11</div>
              <div style={{ color: C.p }}>+</div>
            </div>
          </Card>
          <Card style={{ flex: 1, alignItems: "center", ...show(cue(7)) }}>
            <div style={txt(44, C.ink, 400)}>Số đơn vị điện tích hạt nhân</div>
            <div style={txt(140)}>11</div>
          </Card>
        </div>
      </Frame>
    );
  },

  "B08-1": () => {
    const show = useIn();
    return (
      <Frame style={{ flexDirection: "column", justifyContent: "center", gap: 56 }}>
        <Formula at={0.2}>A = Z + N</Formula>
        <div style={{ display: "flex", gap: 56, ...show(1.4) }}>
          <div style={txt(44, C.ink, 400)}>A: số khối</div>
          <div style={txt(44, C.p, 400)}>Z: số proton</div>
          <div style={txt(44, C.n, 400)}>N: số neutron</div>
        </div>
      </Frame>
    );
  },

  "B08-2": () => {
    const k = useTween();
    const show = useIn();
    return (
      <Frame note>
        <Atom {...Na} size={820} zoom={2.2} eShown={0} split={k(0.3, 1.6, 0, 1, ease.inOut)} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={txt(64)}>Natri</div>
          <div style={{ display: "flex", gap: 24, alignItems: "baseline" }}>
            <div style={{ ...txt(96, C.p), ...show(1.6) }}>11</div>
            <div style={{ ...txt(96), ...show(2) }}>+</div>
            <div style={{ ...txt(96, C.n), ...show(2.4) }}>12</div>
            <div style={{ ...txt(96), ...show(2.8) }}>=</div>
            <div style={{ ...txt(110, C.hi), ...show(3.2) }}>23</div>
          </div>
        </div>
      </Frame>
    );
  },

  // Ký hiệu ²³₁₁Na: cột số (A trên, Z dưới) + chữ Na, nhãn A, Z bên trái.
  "B08-3": () => {
    const cue = useCue();
    const show = useIn();
    const at = cue(3);
    return (
      <Frame style={{ justifyContent: "center", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 150, alignItems: "flex-end" }}>
          <div style={{ ...txt(56, C.hi), ...show(at + 2.4) }}>A (số khối) →</div>
          <div style={{ ...txt(56, C.p), ...show(at + 3.4) }}>Z →</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, ...show(at + 0.6) }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 90 }}>
            <div style={txt(120, C.hi)}>23</div>
            <div style={txt(120, C.p)}>11</div>
          </div>
          <div style={txt(380)}>Na</div>
        </div>
      </Frame>
    );
  },

  "B08-4": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame style={{ justifyContent: "center", gap: 48 }}>
        <Card style={{ flex: 1, alignItems: "center", ...show(0.3) }}>
          <div style={txt(44, C.ink, 400)}>Số khối</div>
          <div style={txt(120, C.hi)}>A = 23</div>
          <div style={txt(40, C.ink, 400)}>số đếm hạt, không đơn vị</div>
        </Card>
        <div style={{ ...txt(120), ...show(cue(5) + 4) }}>≠</div>
        <Card style={{ flex: 1, alignItems: "center", ...show(cue(5)) }}>
          <div style={txt(44, C.ink, 400)}>Khối lượng nguyên tử</div>
          <div style={txt(120, C.e)}>≈ 23 amu</div>
          <div style={txt(40, C.ink, 400)}>vì p, n ≈ 1 amu</div>
        </Card>
      </Frame>
    );
  },

  "B09-1": () => {
    const cue = useCue();
    const show = useIn();
    const box = (title: string, lines: string[], at: number) => (
      <Card style={{ flex: 1, ...show(at) }}>
        <div style={txt(36, C.hi, 600)}>{title}</div>
        {lines.map((l) => (
          <div key={l} style={txt(46)}>
            {l}
          </div>
        ))}
      </Card>
    );
    return (
      <Frame tag="Tóm lại" style={{ flexDirection: "column", justifyContent: "center", gap: 32, alignItems: "stretch" }}>
        <div style={{ display: "flex", gap: 32 }}>
          {box("Thành phần", ["Hạt nhân: proton, neutron", "Vỏ: electron"], cue(2))}
          {box("Kích thước", ["Nguyên tử ≈ 10⁻¹⁰ m", "Hạt nhân nhỏ hơn ≈ 10.000 lần"], cue(3))}
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {box("Khối lượng", ["Gần hết nằm ở hạt nhân"], cue(3) + 2.4)}
          {box("Hạt nhân", ["Z = số p = số e", "A = Z + N"], cue(4))}
        </div>
      </Frame>
    );
  },

  "B09-5": () => {
    const cue = useCue();
    const show = useIn();
    return (
      <Frame tag="Thử ngay" style={{ flexDirection: "column", justifyContent: "center", gap: 56 }}>
        <div style={{ display: "flex", gap: 40, ...show(0.3) }}>
          <Pill color={C.p} style={{ fontSize: 72, padding: "16px 40px" }}>
            17 p
          </Pill>
          <Pill color={C.n} style={{ fontSize: 72, padding: "16px 40px" }}>
            18 n
          </Pill>
        </div>
        <div style={{ display: "flex", gap: 40, alignSelf: "stretch" }}>
          {["A = ?", "Điện tích hạt nhân = ?", "Số e = ?"].map((q, i) => (
            <Card key={q} style={{ flex: 1, alignItems: "center", ...show(cue(6) + i * 1.1) }}>
              <div style={txt(56)}>{q}</div>
            </Card>
          ))}
        </div>
      </Frame>
    );
  },

  // Đồng hồ đếm 5 giây cuối nhịp.
  "B09-7": () => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const len = useLen();
    const show = useIn();
    const left = Math.max(0, Math.min(5, len - f / fps));
    const R = 120;
    const L = 2 * Math.PI * R;
    return (
      <Frame style={{ justifyContent: "center", gap: 96 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ ...txt(72), ...show(0.2) }}>Viết đáp án vào bình luận</div>
          <div style={{ ...txt(52, C.hi), ...show(1.6) }}>Theo dõi để học tiếp Hoá 10</div>
        </div>
        <svg
          width={300}
          height={300}
          viewBox="0 0 300 300"
          style={{ flex: "none", opacity: interpolate(left, [4.9, 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}
        >
          <circle cx={150} cy={150} r={R} fill="none" stroke={C.line} strokeWidth={16} />
          <circle
            cx={150}
            cy={150}
            r={R}
            fill="none"
            stroke={C.hi}
            strokeWidth={16}
            strokeDasharray={L}
            strokeDashoffset={L * (1 - left / 5)}
            transform="rotate(-90 150 150)"
            strokeLinecap="round"
          />
          <text x={150} y={175} textAnchor="middle" fill={C.ink} style={{ font: `700 96px ${FONT}` }}>
            {Math.ceil(left)}
          </text>
        </svg>
      </Frame>
    );
  },
};
