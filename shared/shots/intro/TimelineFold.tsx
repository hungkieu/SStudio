// intro-timeline-fold · TimelineFold · 5s · 1080×1080
// Dải giấy mở từng nếp, để lộ ảnh, ngày và nhãn của mỗi mốc.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, stagger, useTween } from "../../motion";
import {
  box,
  collage,
  CollageBoard,
  CollagePhoto,
  CollageStage,
  CollageTitle,
  lineClamp,
  paperSurface,
} from "./collage";
import landmark from "./assets/landmark-81.jpg";
import construction from "./assets/cong-truong.jpg";
import manhattan from "./assets/manhattan.jpg";

type Event = {
  readonly date: string;
  readonly label: string;
  readonly photo?: string;
  readonly photoPosition?: string;
  // Ảnh cắt giấy nền trong suốt: giữ màu, thu vừa khung thay vì cắt kín.
  readonly cutout?: boolean;
};

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly events?: readonly Event[];
  };
};

const DEMO: readonly Event[] = [
  {
    date: "MỐC 1",
    label: "Bên sông",
    photo: landmark,
    photoPosition: "center 37%",
  },
  { date: "MỐC 2", label: "Công trường", photo: construction },
  { date: "MỐC 3", label: "Đường chân trời", photo: manhattan },
];
const OPEN_AT = dur.base + dur.quick;
const GAP = 9 * stagger;
const HOLD_AT = OPEN_AT + 2 * GAP + dur.slow + dur.base + dur.slow;

export const TimelineFold = ({ data = {} }: Props) => {
  const k = useTween();
  const events = (data.events?.length ? data.events : DEMO).slice(0, 3);
  const width = Math.min(860 / events.length, 396);
  const x = (1080 - width * events.length) / 2;

  return (
    <CollageStage len={HOLD_AT}>
      <CollageBoard name="Dải giấy thời gian">
        <CollageTitle center>{data.title ?? "Ba mốc của một câu chuyện"}</CollageTitle>
        <div
          style={{
            ...box(x - 14, 339, width * events.length + 28, 546),
            ...paperSurface(collage.paper),
            rotate: "-3deg",
            opacity: k(OPEN_AT, OPEN_AT + dur.base, 0, 0.28),
            clipPath: "polygon(0 3%, 100% 0, 99% 98%, 1% 100%)",
          }}
        />
        {events.map((event, i) => {
          const at = OPEN_AT + i * GAP;
          const fold = k(at, at + dur.slow + dur.base, 0, 1, ease.inOut);
          const lifted = k(at + dur.quick, at + dur.slow + dur.base, 22, 0);
          return (
            <div
              key={i}
              style={{
                ...box(x + i * width, 323 + lifted, width + 1, 548),
                transformOrigin: "left center",
                transform: `perspective(950px) rotateY(${(i % 2 === 0 ? -1 : 1) * (1 - fold) * 89}deg)`,
                opacity: k(at, at + dur.quick),
                filter: collage.shadow,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  ...paperSurface(i % 2 === 0 ? collage.ivory : collage.paper),
                  padding: "28px 21px",
                  boxSizing: "border-box",
                  textAlign: "center",
                  borderLeft: i ? `1px solid ${collage.red}` : undefined,
                  clipPath:
                    "polygon(0 0.5%, 32% 0, 67% 0.5%, 100% 0%, 100% 99%, 70% 100%, 28% 99.4%, 0% 100%)",
                }}
              >
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 800,
                    letterSpacing: 1.2,
                    color: collage.red,
                    ...lineClamp(2),
                    minHeight: 74,
                  }}
                >
                  {event.date}
                </div>
                {event.photo ? (
                  <div
                    style={{
                      height: 274,
                      border: `7px solid ${collage.ivory}`,
                      transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                      filter: collage.shadow,
                    }}
                  >
                    <CollagePhoto
                      src={event.photo}
                      position={event.photoPosition}
                      style={event.cutout ? { objectFit: "contain", filter: "none" } : undefined}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      height: 274,
                      display: "grid",
                      placeItems: "center",
                      fontFamily: collage.serif,
                      fontSize: 112,
                      color: collage.red,
                    }}
                  >
                    {i + 1}
                  </div>
                )}
                <div
                  style={{
                    marginTop: 23,
                    fontFamily: collage.serif,
                    fontSize: 45,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: -1.7,
                    ...lineClamp(2),
                  }}
                >
                  {event.label}
                </div>
              </div>
            </div>
          );
        })}
      </CollageBoard>
    </CollageStage>
  );
};
