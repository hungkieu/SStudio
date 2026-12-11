// intro-control-ghost · ControlGhost · 5s · 1080×1080
// Hai bờ sông: cột đối chứng tụt, bản mờ của nó đặt sang bờ kia tụt theo làm mốc, cột thật lệch khỏi mốc và phần lệch sáng lên.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { mau, so } from "../chung";
import { dur, ease, usePop, useTween } from "../../motion";
import { box, collage, CollageBoard, CollageStage, CollageTitle, paperSurface } from "./collage";
import { PaperPerson } from "./paperPerson";

// note: mẩu giấy dưới tên bờ (ví dụ "Tăng lương"), bờ tăng màu đỏ.
type Side = { readonly label: string; readonly before: number; readonly after: number; readonly note?: string };
type Props = {
  readonly data?: {
    readonly title?: string;
    readonly control?: Side;
    readonly treated?: Side;
    readonly diffLabel?: string;
  };
};

const gold = `color-mix(in srgb, ${mau.series[0]} 62%, ${collage.paper})`;
const IN_AT = dur.quick;
const DROP_AT = 1.3;
const GHOST_AT = 1.9;
const GHOST_DROP = 2.3;
const RISE_AT = 2.9;
const DIFF_AT = 3.5;
const HOLD_AT = DIFF_AT + dur.base;
const MAXH = 400;

const Label = ({ children, note, red = false }: { readonly children: string; readonly note?: string; readonly red?: boolean }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
    <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: collage.ivory, textAlign: "center" }}>{children}</div>
    {note ? (
      <div style={{ ...paperSurface(red ? collage.red : collage.paper), color: red ? collage.ivory : collage.ink, fontFamily: collage.serif, fontWeight: 700, fontSize: 34, lineHeight: 1.2, padding: "6px 20px", filter: collage.shadow, whiteSpace: "nowrap" }}>{note}</div>
    ) : null}
  </div>
);

export const ControlGhost = ({ data = {} }: Props) => {
  const k = useTween();
  const pop = usePop();
  const c = data.control ?? { label: "Pennsylvania", before: 23.3, after: 21.2 };
  const tr = data.treated ?? { label: "New Jersey", before: 20.4, after: 21 };
  const ghostAfter = tr.before - (c.before - c.after);
  const diff = tr.after - ghostAfter;
  const px = MAXH / (1.1 * Math.max(c.before, c.after, tr.before, tr.after, ghostAfter));
  const grow = k(IN_AT, IN_AT + dur.slow);
  const hc = px * grow * k(DROP_AT, DROP_AT + dur.slow, c.before, c.after, ease.inOut);
  const ht = px * grow * k(RISE_AT, RISE_AT + dur.slow, tr.before, tr.after, ease.inOut);
  const hg = px * k(GHOST_DROP, GHOST_DROP + dur.slow, tr.before, ghostAfter, ease.inOut);
  const ghost = k(GHOST_AT, GHOST_AT + dur.base);
  const lit = k(DIFF_AT, DIFF_AT + dur.base);
  const bar = (h: number, fill: string, top = 0, dashed = false) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <PaperPerson height={110} color={collage.blue} seed={h > 0 ? Math.round(fill.length) : 0} />
      <div
        style={{
          ...(dashed ? {} : paperSurface(fill)),
          width: 170,
          height: h,
          boxSizing: "border-box",
          border: dashed ? `4px dashed ${collage.ivory}` : undefined,
          display: "flex",
          flexDirection: "column",
          filter: dashed ? undefined : collage.shadow,
        }}
      >
        {top > 0 ? <div style={{ height: top, background: gold, opacity: lit }} /> : null}
      </div>
    </div>
  );

  return (
    <CollageStage len={HOLD_AT}>
      <CollageBoard name="Hai bờ sông">
        {data.title === "" ? null : <CollageTitle>{data.title ?? "So với bờ bên kia"}</CollageTitle>}
        <div style={{ ...box(60, data.title === "" ? 140 : 290, 960, 720), display: "flex", alignItems: "stretch", justifyContent: "center", gap: 40, paddingBottom: 30, boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 16 }}>
            {bar(hc, collage.paper)}
            <Label note={c.note}>{c.label}</Label>
          </div>
          <div style={{ ...paperSurface(collage.paleBlue), width: 70, clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)" }} />
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
              <div style={{ opacity: 0.7 * ghost }}>{bar(hg, collage.ivory, 0, true)}</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 52, lineHeight: 1.2, color: collage.ivory, opacity: lit, transform: `scale(${pop(DIFF_AT, 1.2)})` }}>
                  {data.diffLabel ?? `${diff >= 0 ? "+" : ""}${so(diff)}`}
                </div>
                {bar(ht, collage.ivory, Math.max(0, ht - hg) * lit)}
              </div>
            </div>
            <Label note={tr.note} red>{tr.label}</Label>
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
