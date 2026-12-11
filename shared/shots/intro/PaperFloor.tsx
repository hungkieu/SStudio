// intro-paper-floor · PaperFloor · 5s · 1080×1080
// Thanh sàn giấy nâng từng nấc dưới nhóm người, khung đỏ hạ xuống bao nhóm được áp dụng, nhóm ngoài khung đứng mờ.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { useCurrentFrame, useVideoConfig } from "remotion";
import { dur, usePop, useTween } from "../../motion";
import { box, collage, CollageBoard, CollageStage, CollageTitle, paperSurface } from "./collage";
import { PaperPerson } from "./paperPerson";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly steps?: readonly string[];
    readonly covered?: number;
    readonly outside?: number;
  };
};

const STEPS = ["4,96 triệu", "5,31 triệu", "5,70 triệu"];
const IN_AT = dur.quick;
const STEP_AT = IN_AT + dur.slow;
const STEP_GAP = 0.75;
const RISE = 34;
const GAP = 14;
const COLORS = [collage.red, collage.ivory, collage.paper];

export const PaperFloor = ({ data = {} }: Props) => {
  const k = useTween();
  const pop = usePop();
  const t = useCurrentFrame() / useVideoConfig().fps;
  const steps = (data.steps ?? STEPS).slice(0, 4);
  const covered = Math.max(1, data.covered ?? 5);
  const outside = Math.max(0, data.outside ?? 2);
  const at = steps.map((_, i) => STEP_AT + (i - 1) * STEP_GAP);
  const frameAt = STEP_AT + (steps.length - 1) * STEP_GAP + dur.base;
  const hold = frameAt + dur.slow;
  const idx = Math.max(0, at.filter((a, i) => i > 0 && t >= a).length);
  const lift = at.slice(1).reduce((s, a) => s + k(a, a + dur.base, 0, RISE), 0);
  const w = Math.min(105, (840 - GAP * (covered + outside - 2)) / (covered + outside));
  const frame = k(frameAt, frameAt + dur.base);
  const people = (n: number, from: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = IN_AT + (from + i) * 0.05;
      return (
        <div key={i} style={{ opacity: k(a, a + dur.base), transform: `translateY(${k(a, a + dur.base, 30, 0)}px)` }}>
          <PaperPerson height={2 * w} color={COLORS[(from + i) % 3]} seed={from + i} />
        </div>
      );
    });

  return (
    <CollageStage len={hold} primary={collage.blue}>
      <CollageBoard name="Thanh sàn lương" primary={collage.blue}>
        {data.title === "" ? null : <CollageTitle>{data.title ?? "Mức sàn nâng từng nấc"}</CollageTitle>}
        <div style={{ ...box(60, data.title === "" ? 100 : 300, 960, 700), display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 36, paddingBottom: 40, boxSizing: "border-box" }}>
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10, padding: "36px 28px 28px" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                border: `8px solid ${collage.red}`,
                opacity: frame,
                transform: `scale(${1.08 - 0.08 * frame})`,
              }}
            />
            <div style={{ display: "flex", gap: GAP, justifyContent: "center" }}>{people(covered, 0)}</div>
            <div
              style={{
                ...paperSurface(collage.paper),
                height: 44 + lift,
                opacity: k(IN_AT, IN_AT + dur.base),
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
                paddingTop: 2,
                filter: collage.shadow,
              }}
            >
              <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 34, lineHeight: 1.2, transform: `scale(${pop(at[idx] ?? 0)})` }}>
                {steps[idx]}
              </div>
            </div>
          </div>
          {outside ? (
            <div style={{ display: "flex", gap: GAP, paddingBottom: 28 + 44 + 10, opacity: 0.45 * k(frameAt, frameAt + dur.base) }}>
              {people(outside, covered)}
            </div>
          ) : null}
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
