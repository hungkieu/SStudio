// intro-clue-assembly · ClueAssembly · 5s · 1080×1080
// Ba mảnh ảnh bay vào từ các hướng khác nhau và khớp thành một tấm ảnh.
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
import construction from "./assets/cong-truong.jpg";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly photo?: string;
    readonly photoPosition?: string;
    readonly caption?: string;
  };
};

const REVEAL_AT = dur.base;
const GAP = 7 * stagger;
const FLIGHT = 2 * dur.slow;
const FRAME_AT = REVEAL_AT + 2 * GAP + FLIGHT - dur.base;
const HOLD_AT = FRAME_AT + dur.slow + dur.base;
const PHOTO = { x: 141, y: 328, width: 798, height: 562 };
const PARTS = [
  {
    x: -426,
    y: 110,
    tilt: -17,
    origin: "17% 62%",
    clip: "polygon(0 0, 33% 0, 38% 20%, 31% 38%, 36% 58%, 30% 82%, 35% 100%, 0 100%)",
  },
  {
    x: 17,
    y: -540,
    tilt: 11,
    origin: "50% 47%",
    clip: "polygon(32.9% 0, 65% 0, 69% 15%, 63% 34%, 68% 55%, 64% 75%, 70% 100%, 34.9% 100%, 29.9% 82%, 35.9% 58%, 30.9% 38%, 37.9% 20%)",
  },
  {
    x: 446,
    y: 158,
    tilt: 16,
    origin: "83% 62%",
    clip: "polygon(64.9% 0, 100% 0, 100% 100%, 69.9% 100%, 63.9% 75%, 67.9% 55%, 62.9% 34%, 68.9% 15%)",
  },
] as const;

export const ClueAssembly = ({ data = {} }: Props) => {
  const k = useTween();
  const framed = k(FRAME_AT, HOLD_AT, 0, 1, ease.out);
  const photo = data.photo ?? construction;

  return (
    <CollageStage len={HOLD_AT}>
      <CollageBoard name="Ba mảnh ghép">
        <CollageTitle>{data.title ?? "Ghép lại hiện trường"}</CollageTitle>
        <div
          style={{
            ...box(
              PHOTO.x - 14,
              PHOTO.y - 14,
              PHOTO.width + 28,
              PHOTO.height + 28,
            ),
            ...paperSurface(),
            opacity: framed,
            filter: collage.shadow,
            clipPath: "polygon(0.3% 0, 99.7% 0.2%, 100% 99.6%, 0% 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(261px 0 0)",
          }}
        >
          {PARTS.map((part, i) => {
            const at = REVEAL_AT + i * GAP;
            const drift = k(at, at + FLIGHT, 1, 0, ease.inOut);
            return (
              <div
                key={i}
                style={{
                  ...box(PHOTO.x, PHOTO.y, PHOTO.width, PHOTO.height),
                  transformOrigin: part.origin,
                  transform: `translate(${drift * part.x}px,${drift * part.y}px) rotate(${drift * part.tilt}deg)`,
                  opacity: k(at, at + dur.quick),
                  filter: drift > 0.01 ? collage.shadow : undefined,
                }}
              >
                <CollagePhoto
                  src={photo}
                  position={data.photoPosition}
                  style={{ clipPath: part.clip }}
                />
              </div>
            );
          })}
        </div>
        <div
          style={{
            ...box(PHOTO.x, PHOTO.y + PHOTO.height + 32, PHOTO.width, 63),
            ...lineClamp(1),
            opacity: framed,
            textAlign: "center",
            color: collage.ivory,
            fontWeight: 700,
            fontFamily: collage.serif,
            fontSize: 32,
          }}
        >
          {data.caption ?? (data.photo ? "" : "Một góc công trường, TP.HCM")}
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
