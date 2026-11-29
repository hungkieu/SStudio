// intro-map-pin · MapPin · 5s · 1080×1080
// Bản đồ giấy mở, ghim rơi xuống rồi sợi chỉ nối địa điểm tới tấm ảnh.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { Img } from "remotion";
import { dur, ease, useTween } from "../../motion";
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
import hoaKy from "../map/assets/hoa-ky.json";
import manhattan from "./assets/manhattan.jpg";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly label?: string;
    readonly mapImage?: string;
    readonly pin?: { readonly x: number; readonly y: number };
    readonly photo?: string;
    readonly photoPosition?: string;
    readonly credit?: string;
  };
};

const MAP = { x: 69, y: 303, size: 531 };
const MAP_AT = dur.base;
const PIN_AT = MAP_AT + dur.slow + dur.quick;
const THREAD_AT = PIN_AT + dur.base;
const PHOTO_AT = THREAD_AT + dur.quick;
const HOLD_AT = PHOTO_AT + dur.slow + dur.base + dur.quick;
const limit = (n: number) => Math.max(0, Math.min(1, n));

export const MapPin = ({ data = {} }: Props) => {
  const k = useTween();
  const map = k(MAP_AT, MAP_AT + dur.slow, 0, 1, ease.inOut);
  const pin = k(PIN_AT, PIN_AT + dur.base, 0, 1, ease.in);
  const thread = k(THREAD_AT, THREAD_AT + dur.slow, 0, 1, ease.inOut);
  const photo = k(PHOTO_AT, PHOTO_AT + dur.slow, 0, 1, ease.out);
  const pinX = MAP.x + MAP.size * limit(data.pin?.x ?? 0.775);
  const pinY = MAP.y + MAP.size * limit(data.pin?.y ?? 0.311);
  const label = data.label ?? "New York";
  const credit = data.credit ?? (data.mapImage ? "" : "Bản đồ · Natural Earth");
  const threadPath = `M${pinX} ${pinY} C${Math.max(pinX + 54, 582)} ${pinY - 44}, 590 625, 697 590`;

  return (
    <CollageStage len={HOLD_AT}>
      <CollageBoard name="Bản đồ và ghim">
        <CollageTitle>{data.title ?? "Một điểm trên bản đồ"}</CollageTitle>
        <div
          style={{
            ...box(MAP.x, MAP.y, MAP.size, MAP.size),
            ...paperSurface(collage.paper),
            filter: collage.shadow,
            clipPath: `polygon(0 0, ${map * 100}% 0, ${map * 100}% 100%, 0 100%)`,
          }}
        >
          {data.mapImage ? (
            <Img
              src={data.mapImage}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "fill",
                opacity: 0.83,
                filter: "grayscale(0.8) sepia(.15)",
              }}
            />
          ) : (
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 1080 1080"
              style={{ display: "block" }}
            >
              {[180, 360, 540, 720, 900].map((n) => (
                <path
                  key={n}
                  d={`M${n} 0 V1080 M0 ${n} H1080`}
                  stroke={collage.ink}
                  strokeWidth={2}
                  opacity={0.18}
                />
              ))}
              <path
                d={hoaKy.outline}
                fill={collage.red}
                fillRule="evenodd"
                stroke={collage.ink}
                strokeWidth={3}
                opacity={0.8}
              />
            </svg>
          )}
          <div
            style={{
              ...box(19, 491, 495, 28),
              fontSize: 17,
              fontWeight: 700,
              ...lineClamp(1),
            }}
          >
            {credit}
          </div>
        </div>
        <svg
          width={1080}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d={threadPath}
            pathLength={1}
            stroke={collage.ivory}
            strokeWidth={9}
            fill="none"
            opacity={0.9}
            strokeDasharray="1 1"
            strokeDashoffset={1 - thread}
          />
          <path
            d={threadPath}
            pathLength={1}
            stroke={collage.red}
            strokeWidth={5}
            fill="none"
            strokeDasharray="1 1"
            strokeDashoffset={1 - thread}
          />
          <g
            opacity={k(PIN_AT, PIN_AT + dur.quick)}
            transform={`translate(${pinX} ${pinY - (1 - pin) * 136})`}
          >
            <path
              d="M0 0 C-11 -23 -29 -39 -29 -57 A29 29 0 1 1 29 -57 C29 -39 11 -23 0 0Z"
              fill={collage.red}
              stroke={collage.ivory}
              strokeWidth={5}
            />
            <circle cy={-57} r={8} fill={collage.ivory} />
          </g>
        </svg>
        <div
          style={{
            ...box(648, 355, 354, 444),
            opacity: photo,
            transform: `translate(${60 * (1 - photo)}px,${38 * (1 - photo)}px) rotate(${8 - 3 * photo}deg)`,
            filter: collage.shadow,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "13px 13px 0",
              ...paperSurface(),
              clipPath: "polygon(0.3% 0, 99.8% 0.4%, 99% 100%, 0 99.5%)",
            }}
          >
            <div style={{ height: 341 }}>
              <CollagePhoto
                src={data.photo ?? manhattan}
                position={data.photoPosition}
              />
            </div>
            <div
              style={{
                padding: "13px 7px 0",
                fontFamily: collage.serif,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 0.96,
                ...lineClamp(2),
              }}
            >
              {label}
            </div>
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
