// neon-headlines · NeonHeadlines · 5s · 1080×1080
// Ba thẻ tin trượt vào, chip neon quét nhấn từ khoá từng tiêu đề, nét đứt gấp khúc dồn về thẻ tổng kết rồi thẻ này bật glow.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md, phong cách: neon/STYLE.md
import { dur, ease, useTween } from "../../motion";
import { BODY, CardLabel, Chip, DashPath, NeonCard, NeonIcon, type NeonIconName, NeonStage, neon, softShadow } from "./neon";

type Headline = { readonly source: string; readonly before?: string; readonly key: string; readonly after?: string };
type Point = { readonly icon: NeonIconName; readonly label: string };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly headlines?: readonly [Headline, Headline, Headline];
    readonly points?: readonly [Point, Point, Point];
  };
};

const HEADLINES: readonly [Headline, Headline, Headline] = [
  { source: "Tin tài chính", before: "Trái phiếu chính phủ ", key: "sụt giá chớp nhoáng", after: " trong một phiên" },
  { source: "Thời báo kinh tế", key: "Vỡ nợ quốc gia", after: " lớn nhất thập kỷ" },
  { source: "Nhật báo thị trường", before: "Bài học từ ", key: "khủng hoảng chứng khoán", after: " 2015" },
];
const POINTS: readonly [Point, Point, Point] = [
  { icon: "globe", label: "Khác quốc gia" },
  { icon: "bank", label: "Khác thị trường" },
  { icon: "alert", label: "Khác khủng hoảng" },
];

// Cột trái 480 + khe 100 + cột phải 340 = 920. Thẻ tin 240 cao, cách 28; thẻ tổng kết 560 cao, giữa dọc.
const CARD_W = 480;
const CARD_H = 240;
const CARD_GAP = 28;
const COL_GAP = 100;
const SUM_W = BODY.w - CARD_W - COL_GAP;
const SUM_H = 560;
const SUM_PAD = 30;
const SUM_GAP = 20;
const cardTop = (BODY.h - (3 * CARD_H + 2 * CARD_GAP)) / 2;
const cardMid = (i: number) => cardTop + CARD_H / 2 + i * (CARD_H + CARD_GAP);
const itemH = (SUM_H - 2 * SUM_PAD - 2 * SUM_GAP) / 3;
const itemMid = (i: number) => (BODY.h - SUM_H) / 2 + SUM_PAD + itemH / 2 + i * (itemH + SUM_GAP);

const T_CARD = 0.15;
const T_CHIP = 0.9;
const CHIP_GAP = 0.4;
const T_LINK = 2.15;
const T_SUM = 2.5;
const T_ON = 3.4;

export const NeonHeadlines = ({ data = {} }: Props) => {
  const k = useTween();
  const headlines = data.headlines ?? HEADLINES;
  const points = data.points ?? POINTS;
  const midX = CARD_W + COL_GAP / 2;

  return (
    <NeonStage title={data.title ?? "Mỗi lần một nơi, cùng một kiểu"}>
      <svg width={BODY.w} height={BODY.h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[0, 1, 2].map((i) => (
          <DashPath
            key={i}
            id={`headline-link-${i}`}
            d={`M${CARD_W} ${cardMid(i)} H${midX} V${itemMid(i)} H${CARD_W + COL_GAP}`}
            p={k(T_LINK + i * 0.1, T_LINK + i * 0.1 + 0.6, 0, 1, ease.inOut)}
            color={neon.inkSoft}
          />
        ))}
      </svg>

      <div style={{ display: "flex", gap: COL_GAP, width: BODY.w, height: BODY.h, alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: CARD_GAP, width: CARD_W }}>
          {headlines.map((h, i) => {
            const at = T_CARD + i * 0.15;
            const chipAt = T_CHIP + i * CHIP_GAP;
            return (
              <div
                key={i}
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  boxSizing: "border-box",
                  borderRadius: 18,
                  overflow: "hidden",
                  background: neon.bg,
                  boxShadow: `inset 0 0 0 1px ${neon.line}, ${softShadow}`,
                  display: "flex",
                  flexDirection: "column",
                  opacity: k(at, at + 0.25),
                  transform: `translateX(${k(at, at + dur.base, -48, 0)}px)`,
                }}
              >
                <div style={{ height: 56, flexShrink: 0, background: neon.card, display: "flex", alignItems: "center", gap: 14, padding: "0 24px" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2, color: neon.ink, marginRight: "auto" }}>{h.source}</div>
                  {[46, 34, 40].map((w, j) => (
                    <div key={j} style={{ width: w, height: 8, borderRadius: 4, background: neon.ghost }} />
                  ))}
                </div>
                <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 24px" }}>
                  <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.28, letterSpacing: -0.5, color: neon.ink, textWrap: "balance" }}>
                    {h.before}
                    <Chip p={k(chipAt, chipAt + 0.45, 0, 1, ease.inOut)}>{h.key}</Chip>
                    {h.after}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ opacity: k(T_SUM, T_SUM + 0.25), transform: `scale(${k(T_SUM, T_SUM + dur.base, 0.85, 1, ease.pop)})` }}>
          <NeonCard size={SUM_W} on={k(T_ON, T_ON + 0.4)} style={{ height: SUM_H, padding: SUM_PAD, gap: SUM_GAP }}>
            {points.map((pt, i) => {
              const at = T_SUM + 0.2 + i * 0.12;
              return (
                <div
                  key={i}
                  style={{
                    height: itemH,
                    alignSelf: "stretch",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    opacity: k(at, at + 0.2),
                    transform: `translateY(${k(at, at + dur.base, 16, 0)}px)`,
                  }}
                >
                  <NeonIcon name={pt.icon} size={84} />
                  <CardLabel>{pt.label}</CardLabel>
                </div>
              );
            })}
          </NeonCard>
        </div>
      </div>
    </NeonStage>
  );
};
