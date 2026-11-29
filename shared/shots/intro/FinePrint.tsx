// intro-fine-print · FinePrint · 5s · 1080×1080
// Kính lúp giấy quét qua tài liệu, phóng to và gạch chân một cụm chữ.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { dur, ease, useTween } from "../../motion";
import {
  box,
  collage,
  CollageBoard,
  CollageStage,
  CollageTitle,
  lineClamp,
  paperSurface,
} from "./collage";

type Props = {
  readonly data?: {
    readonly title?: string;
    readonly documentTitle?: string;
    readonly detailLabel?: string;
    readonly detail?: string;
    readonly lines?: readonly [string, string, string, string];
  };
};

const LINES = [
  "Điều 01  ·  Thời hạn vay",
  "Điều 02  ·  Kỳ thanh toán",
  "Điều 04  ·  Điều kiện tất toán",
  "Điều 05  ·  Phí trả nợ trước hạn",
] as const;
const DOC = { x: 152, y: 311, width: 766, height: 561 };
const DOC_EDGE = "polygon(0.5% 2%, 98.9% 0, 100% 99.4%, 0 100%, 0.6% 66%)";
const DIAMETER = 329;
const ZOOM = 1.65;
const LENS_AT = dur.slow;
const SCAN_AT = LENS_AT + dur.base;
const MARK_AT = SCAN_AT + 2 * dur.slow;
const HOLD_AT = MARK_AT + dur.slow;

export const FinePrint = ({ data = {} }: Props) => {
  const k = useTween();
  const arrive = k(LENS_AT, SCAN_AT);
  const scan = k(SCAN_AT, MARK_AT, 0, 1, ease.inOut);
  const mark = k(MARK_AT, HOLD_AT, 0, 1, ease.inOut);
  const x = 317 + 179 * scan - 74 * (1 - arrive);
  const y = 472 + 139 * scan - 53 * (1 - arrive);
  const lines = data.lines ?? LINES;
  const document = (
    <div
      style={{
        ...box(0, 0, DOC.width, DOC.height),
        ...paperSurface(),
        clipPath: DOC_EDGE,
        fontFamily: collage.serif,
      }}
    >
      <div
        style={{
          ...box(59, 48, 648, 56),
          ...lineClamp(1),
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        {data.documentTitle ?? "Hợp đồng vay"}
      </div>
      <div
        style={{
          ...box(59, 115, 648, 1),
          borderTop: "3px solid " + collage.blue,
        }}
      />
      {lines.map((line, i) => (
        <div
          key={i}
          style={{
            ...box(59, [156, 213, 366, 426][i], 648, 40),
            ...lineClamp(1),
            fontSize: 29,
            color: collage.ink,
            opacity: 0.77,
          }}
        >
          {line}
        </div>
      ))}
      <div
        style={{
          ...box(59, 280, 147, 38),
          ...lineClamp(1),
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {data.detailLabel ?? "Điều 03"}
      </div>
      <div
        style={{
          ...box(250, 279, 188, 43),
          ...lineClamp(1),
          textAlign: "center",
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        {data.detail ?? "Lãi suất thả nổi"}
      </div>
      <svg
        width={188}
        height={15}
        viewBox="0 0 220 15"
        style={box(250, 317, 188, 15)}
      >
        <path
          d="M3 8 Q101 0 215 7 L191 11"
          pathLength={1}
          fill="none"
          stroke={collage.blue}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="1 1"
          strokeDashoffset={1 - mark}
        />
      </svg>
      <div
        style={{
          ...box(59, 491, 648, 1),
          borderTop: "2px dashed " + collage.blue,
          opacity: 0.5,
        }}
      />
    </div>
  );

  return (
    <CollageStage len={HOLD_AT} primary={collage.blue}>
      <CollageBoard name="Kính lúp và điều khoản" primary={collage.blue}>
        <CollageTitle>{data.title ?? "Đọc kỹ dòng chữ nhỏ"}</CollageTitle>
        <div
          style={{
            ...box(DOC.x, DOC.y, DOC.width, DOC.height),
            filter: collage.shadow,
          }}
        >
          {document}
        </div>
        <div
          style={{
            ...box(x, y, 0, 0),
            opacity: arrive,
            filter: collage.shadow,
          }}
        >
          <div
            style={{
              ...box(93, 112, 256, 72),
              ...paperSurface(collage.paper),
              clipPath: "polygon(0 8%, 96% 0, 100% 94%, 0 100%)",
              transform: "rotate(43deg)",
              transformOrigin: "12px 28px",
              borderBottom: "10px solid " + collage.ink,
            }}
          />
          <div
            style={{
              ...box(-DIAMETER / 2, -DIAMETER / 2, DIAMETER, DIAMETER),
              borderRadius: "50%",
              overflow: "hidden",
              ...paperSurface(),
              boxShadow:
                "0 0 0 7px " + collage.ink + ", 0 0 0 20px " + collage.paper,
            }}
          >
            <div
              style={{
                ...box(
                  DIAMETER / 2 - (x - DOC.x) * ZOOM,
                  DIAMETER / 2 - (y - DOC.y) * ZOOM,
                  DOC.width,
                  DOC.height,
                ),
                transform: `scale(${ZOOM})`,
                transformOrigin: "top left",
              }}
            >
              {document}
            </div>
            <div
              style={{
                ...box(19, 18, 132, 123),
                borderRadius: "66% 0 0 0",
                borderTop: "6px solid " + collage.ivory,
                opacity: 0.87,
                transform: "rotate(-23deg)",
              }}
            />
          </div>
        </div>
      </CollageBoard>
    </CollageStage>
  );
};
