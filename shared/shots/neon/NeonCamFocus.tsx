// neon-cam-focus · NeonCamFocus · 5s · 1080×1080
// Camera đẩy chiều sâu (đổi tiêu cự): bảng số liệu dựng xong thì lùi ra sau, nhoè và nhạt; lớp thẻ phía trước từ nhoè thành nét, nối vào đích, huy hiệu bật.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md, phong cách: neon/STYLE.md
import { random } from "remotion";
import { dur, ease, useTween } from "../../motion";
import { BODY, CardLabel, DashPath, NeonCard, NeonIcon, type NeonIconName, NeonStage, neon, neonGlow, softShadow } from "./neon";

type Item = { readonly icon: NeonIconName; readonly label: string };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly backdrop?: string; // tên biểu đồ ở lớp sau
    readonly sources?: readonly [Item, Item];
    readonly target?: Item;
    readonly badge?: "cross" | "check";
    readonly seed?: string;
  };
};

// Lớp sau: cột 3 thẻ nhỏ 180 + khe 40 + panel 700 = 920, cao 632.
const SMALL = 180;
const BACK_H = 632;
const PANEL_W = BODY.w - SMALL - 40;
// Lớp trước: cột nguồn 220 + khe 200 + đích 240 = 660, giữa ngang; nguồn cách nhau 200.
const SRC = 220;
const SRC_GAP = 200;
const TGT = 240;
const FRONT_W = SRC + 200 + TGT;
const fx0 = (BODY.w - FRONT_W) / 2;
const srcMid = (i: number) => (BODY.h - (2 * SRC + SRC_GAP)) / 2 + SRC / 2 + i * (SRC + SRC_GAP);
const tgtX = fx0 + SRC + 200 + TGT / 2;
const tgtTop = (BODY.h - TGT) / 2;
const BADGE = 84;

const T_PUSH = 1.35; // camera bắt đầu đẩy, lớp sau lùi
const T_FRONT = 1.6; // lớp trước vào nét
const T_LINK = 2.45;
const T_BADGE = 3.25;

export const NeonCamFocus = ({ data = {} }: Props) => {
  const k = useTween();
  const sources = data.sources ?? [
    { icon: "news", label: "Tin xấu" },
    { icon: "people", label: "Nhà đầu tư" },
  ];
  const target = data.target ?? { icon: "chart", label: "Giá cổ phiếu" };
  const push = k(T_PUSH, T_PUSH + dur.slow, 0, 1, ease.inOut);

  // Đường giá lớp sau: đi lên đều, vẽ trong 1s đầu.
  const seed = data.seed ?? "focus";
  let v = 0;
  const pts = Array.from({ length: 60 }, (_, i) => (v += random(`${seed}-${i}`) - 0.38));
  const lo = Math.min(...pts);
  const hi = Math.max(...pts);
  const draw = k(0.3, 1.3, 0, 1, ease.inOut) * (pts.length - 1);
  const line = pts
    .slice(0, Math.floor(draw) + 1)
    .map((p, i) => `${i ? "L" : "M"}${40 + (i / (pts.length - 1)) * (PANEL_W - 80)},${BACK_H - 60 - ((p - lo) / (hi - lo)) * (BACK_H - 190)}`)
    .join(" ");

  const front = (i: number) => {
    const p = k(T_FRONT + i * 0.15, T_FRONT + i * 0.15 + dur.slow);
    // Vào nét: từ to, nhoè, trong suốt (sát ống kính) về đúng cỡ.
    return { opacity: p, filter: `blur(${10 * (1 - p)}px)`, transform: `scale(${1.25 - 0.25 * p})` };
  };
  const badgeOn = k(T_BADGE, T_BADGE + 0.35);

  return (
    <NeonStage title={data.title ?? "Tin xấu hết tác dụng"}>
      {/* Lớp sau */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          gap: 40,
          transform: `scale(${1 + 0.1 * push})`,
          filter: `blur(${9 * push}px)`,
          opacity: 1 - 0.55 * push,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: (BACK_H - 3 * SMALL) / 2 }}>
          {(["bank", "people", "globe"] as const).map((icon, i) => (
            <div key={icon} style={{ opacity: k(0.1 + i * 0.1, 0.4 + i * 0.1) }}>
              <NeonCard size={SMALL}>
                <NeonIcon name={icon} size={90} />
              </NeonCard>
            </div>
          ))}
        </div>
        <div
          style={{
            position: "relative",
            width: PANEL_W,
            height: BACK_H,
            borderRadius: 22,
            background: neon.panel,
            boxShadow: `inset 0 0 0 1px ${neon.line}, ${softShadow}`,
            opacity: k(0, 0.35),
          }}
        >
          <div style={{ position: "absolute", left: 40, top: 32, fontSize: 30, fontWeight: 700, lineHeight: 1.2, color: neon.inkSoft }}>
            {data.backdrop ?? "Chỉ số chứng khoán"}
          </div>
          <svg width={PANEL_W} height={BACK_H} style={{ position: "absolute", inset: 0 }}>
            <path d={line} fill="none" stroke={neon.hot} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" style={{ filter: neonGlow() }} />
          </svg>
        </div>
      </div>

      {/* Lớp trước */}
      <svg width={BODY.w} height={BODY.h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[0, 1].map((i) => {
          const y = srcMid(i);
          const endY = i === 0 ? tgtTop - BADGE / 2 - 4 : tgtTop + TGT + 10;
          return (
            <DashPath
              key={i}
              id={`focus-link-${i}`}
              d={`M${fx0 + SRC + 10} ${y} H${tgtX} V${endY}`}
              p={k(T_LINK + i * 0.12, T_LINK + i * 0.12 + 0.6, 0, 1, ease.inOut)}
              color={neon.ink}
              width={3}
            />
          );
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 200, paddingLeft: fx0 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: SRC_GAP }}>
          {sources.map((s, i) => (
            <div key={i} style={front(i)}>
              <NeonCard size={SRC} style={{ background: neon.bg }}>
                <NeonIcon name={s.icon} size={100} />
                <CardLabel>{s.label}</CardLabel>
              </NeonCard>
            </div>
          ))}
        </div>
        <div style={{ position: "relative", ...front(2) }}>
          <NeonCard size={TGT} on={badgeOn} style={{ background: neon.bg }}>
            <NeonIcon name={target.icon} size={110} />
            <CardLabel>{target.label}</CardLabel>
          </NeonCard>
          {/* Huy hiệu ngồi trên mép trên thẻ đích */}
          <div
            style={{
              position: "absolute",
              left: TGT / 2 - BADGE / 2,
              top: -BADGE / 2,
              opacity: badgeOn,
              transform: `scale(${k(T_BADGE, T_BADGE + dur.base, 0.4, 1, ease.pop)})`,
              filter: neonGlow(neon.hot, badgeOn),
            }}
          >
            <NeonIcon name={data.badge ?? "cross"} size={BADGE} />
          </div>
        </div>
      </div>
    </NeonStage>
  );
};
