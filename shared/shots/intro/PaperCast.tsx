// intro-paper-cast · PaperCast · 5s · 1080×1080
// Đám người giấy nhiều dạng bật lên theo hàng, rồi cùng chuyển từ đứng sang tư thế riêng của mỗi người.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, useTween } from "../../motion";
import { box, collage, CollageBoard, CollageStage, CollageTitle } from "./collage";
import { KINDS, PaperPerson, POSES, type Kind, type Pose } from "./paperPerson";

type Person = { readonly kind?: Kind; readonly pose?: Pose; readonly color?: string; readonly hat?: boolean; readonly label?: string };
type Props = { readonly data?: { readonly title?: string; readonly people?: readonly Person[] } };

const KIND_LABEL: Record<Kind, string> = { nam: "Nam", nu: "Nữ", "tre-em": "Trẻ em", "nguoi-gia": "Người già", "cong-nhan": "Công nhân", "dau-bep": "Đầu bếp", "nhan-vien": "Nhân viên" };
const POSE_LABEL: Record<Pose, string> = { idle: "Đứng", point: "Chỉ", wave: "Vẫy", hold: "Cầm", walk: "Đi", run: "Chạy", cheer: "Reo", sad: "Buồn", shrug: "Nhún vai", think: "Nghĩ", nod: "Gật" };
const DEMO: readonly Person[] = [
  ...KINDS.map((kind) => ({ kind, label: KIND_LABEL[kind] })),
  ...POSES.map((pose, i) => ({ pose, kind: KINDS[i % KINDS.length], label: POSE_LABEL[pose] })),
];
const COLORS = [collage.red, collage.ivory, collage.paper];
const PER_ROW = 6;
const IN_AT = dur.quick;
const POSE_AT = 1.4;
const HOLD_AT = POSE_AT + dur.slow + dur.base;

export const PaperCast = ({ data = {} }: Props) => {
  const k = useTween();
  const people = (data.people ?? DEMO).slice(0, 18);
  const rows = Array.from({ length: Math.ceil(people.length / PER_ROW) }, (_, r) => people.slice(r * PER_ROW, (r + 1) * PER_ROW));
  const h = Math.min(260, 700 / rows.length - 56);
  const blend = k(POSE_AT, POSE_AT + dur.slow);

  return (
    <CollageStage len={HOLD_AT} primary={collage.blue}>
      <CollageBoard name="Đám người giấy" primary={collage.blue}>
        {data.title === "" ? null : <CollageTitle>{data.title ?? "Nhân vật giấy"}</CollageTitle>}
        <div style={{ ...box(60, 260, 960, 780), display: "flex", flexDirection: "column", justifyContent: data.title === "" ? "center" : "flex-end", gap: 20 }}>
          {rows.map((row, r) => (
            <div key={r} style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
              {row.map((p, i) => {
                const n = r * PER_ROW + i;
                const a = IN_AT + n * 0.04;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: k(a, a + dur.base), transform: `translateY(${k(a, a + dur.base, 30, 0)}px)` }}>
                    <PaperPerson height={h} kind={p.kind} pose={p.pose} hat={p.hat} color={p.color ?? COLORS[n % 3]} seed={n} blend={blend} />
                    {p.label ? <div style={{ fontFamily: collage.serif, fontWeight: 700, fontSize: 28, lineHeight: 1.2, color: collage.ivory }}>{p.label}</div> : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
