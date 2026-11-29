// intro-newspaper-tear · NewspaperTear · 5s · 1080×1080
// Hai nửa báo rách tách theo đường chéo, lộ ảnh rồi mẩu giấy tiêu đề hạ xuống.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { AbsoluteFill, Img, random } from "remotion";
import { dur, ease, useTween } from "../../motion";
import { mau } from "../chung";
import defaultPhoto from "./assets/landmark-81.jpg";
import { box, collage, CollageStage, lineClamp } from "./collage";

type Props = {
  readonly data?: {
    readonly photo?: string;
    readonly photoPosition?: string;
    readonly headline?: string;
    readonly section?: string;
  };
};

const TEAR_AT = dur.base;
const PULL_AT = TEAR_AT + dur.base;
const PAPER_END = PULL_AT + dur.slow + dur.base;
const LABEL_AT = PAPER_END + dur.quick;
const LAND_AT = LABEL_AT + dur.slow;
const HOLD_AT = LAND_AT + dur.quick + dur.base;
const { serif, ink, red, paper: newsprint, ivory, texture } = collage;

const EDGE = Array.from({ length: 87 }, (_, i) => {
  const t = i / 86;
  return {
    t,
    x: 1098 - t * 1092 + (random(`mép-${i}`) - 0.5) * 37,
    y: -250 + t * 1580,
    fibre: 6 + random(`sợi-${i}`) * 11,
  };
});

const newspaperRows = [
  0.95, 0.84, 0.9, 1, 0.81, 0.94, 0.9, 0.96, 0.68, 0.97, 0.88, 0.76, 0.92,
];

const Column = ({
  x,
  y,
  width,
  rows = 13,
}: {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly rows?: number;
}) => (
  <div style={box(x, y, width, rows * 21)}>
    {newspaperRows.slice(0, rows).map((line, i) => (
      <div
        key={i}
        style={{
          ...box(0, i * 21, width * line, i % 5 === 0 ? 6 : 4),
          background: ink,
          opacity: i % 5 === 0 ? 0.35 : 0.22,
        }}
      />
    ))}
  </div>
);

const Newspaper = () => (
  <AbsoluteFill
    showInTimeline={false}
    style={{ color: ink, fontFamily: serif }}
  >
    <div
      style={{
        position: "absolute",
        inset: -270,
        backgroundImage: `${texture}, linear-gradient(116deg, ${ivory}, ${newsprint} 72%)`,
      }}
    />
    <div
      style={{
        ...box(83, 47, 918, 26),
        fontSize: 19,
        letterSpacing: 5,
        fontWeight: 700,
      }}
    >
      ẤN BẢN THÀNH PHỐ
    </div>
    <div
      style={{
        ...box(78, 94, 925, 185),
        fontSize: 174,
        letterSpacing: -12,
        fontWeight: 700,
        lineHeight: 1.08,
      }}
    >
      BẢN TIN
    </div>
    <div
      style={{
        ...box(83, 286, 916, 15),
        borderTop: `5px solid ${ink}`,
        borderBottom: `2px solid ${ink}`,
      }}
    />
    <div
      style={{
        ...box(84, 353, 470, 195),
        fontSize: 86,
        letterSpacing: -5,
        fontWeight: 700,
        lineHeight: 0.99,
      }}
    >
      Chuyện
      <br />
      thành phố
    </div>
    <Column x={86} y={576} width={425} />
    <Column x={560} y={360} width={201} />
    <Column x={800} y={360} width={190} />
    <Column x={560} y={770} width={201} rows={10} />
    <Column x={800} y={770} width={190} rows={10} />
    <div
      style={{
        ...box(560, 664, 430, 58),
        borderBlock: `3px solid ${ink}`,
        opacity: 0.55,
      }}
    />
  </AbsoluteFill>
);

const TornPiece = ({
  left,
  rip,
  pull,
}: {
  readonly left: boolean;
  readonly rip: number;
  readonly pull: number;
}) => {
  const sign = left ? -1 : 1;
  const contour = (inner: boolean) => {
    const edge = EDGE.map(({ x, y, t, fibre }) => {
      const local = Math.max(0, Math.min(1, (rip - t * 0.84) / 0.16));
      return `${x + sign * local * (36 + (inner ? fibre : 0))}px ${y}px`;
    });
    const side = left ? -250 : 1330;
    return `polygon(${side}px -250px, ${edge.join(", ")}, ${side}px 1330px)`;
  };
  return (
    <AbsoluteFill
      showInTimeline={false}
      style={{
        transform: `translate(${sign * pull * (left ? 730 : 600)}px, ${sign * pull * (left ? 44 : 104)}px)`,
        filter: `drop-shadow(0 12px 13px ${mau.bg}55)`,
      }}
    >
      <AbsoluteFill showInTimeline={false} style={{ clipPath: contour(false) }}>
        <div
          style={{
            position: "absolute",
            inset: -270,
            backgroundImage: texture,
            backgroundColor: ivory,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill showInTimeline={false} style={{ clipPath: contour(true) }}>
        <Newspaper />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Photo = ({
  src,
  position = "center 52%",
}: {
  readonly src: string;
  readonly position?: string;
}) => (
  <div
    style={{
      ...box(382, 103, 535, 744),
      transform: "rotate(6deg)",
      filter: `drop-shadow(4px 13px 10px ${mau.bg}77)`,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: ivory,
        backgroundImage: texture,
        clipPath:
          "polygon(0.3% 0%, 100% 0.7%, 99.6% 87%, 100% 100%, 0% 99.6%, 0.5% 33%)",
      }}
    >
      <Img
        src={src}
        style={{
          ...box(14, 14, 507, 716),
          objectFit: "cover",
          objectPosition: position,
          filter: "grayscale(1) sepia(.2) contrast(1.13)",
        }}
      />
    </div>
  </div>
);

const Headline = ({
  title,
  section,
}: {
  readonly title: string;
  readonly section: string;
}) => {
  const k = useTween();
  const land = k(LABEL_AT, LAND_AT, 0, 1, ease.inOut);
  const settle = k(LAND_AT, LAND_AT + dur.quick, 0, 1);
  const offset = (1 - land) * -325 + (1 - settle) * land * 12;
  return (
    <div
      style={{
        ...box(102, 746, 733, 248),
        opacity: k(LABEL_AT, LABEL_AT + dur.quick),
        transform: `translate(${(1 - land) * -110}px, ${offset}px) rotate(${-17 + land * 11 + settle * 2}deg)`,
        filter: `drop-shadow(4px 13px 9px ${mau.bg}80)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "26px 32px 26px 43px",
          clipPath:
            "polygon(0% 6%, 8% 5%, 10% 3%, 17% 5%, 21% 2%, 42% 3%, 53% 0%, 60% 3%, 78% 1%, 91% 3%, 100% 1%, 98% 43%, 99% 64%, 97% 96%, 85% 95%, 81% 98%, 74% 96%, 54% 100%, 35% 97%, 28% 99%, 16% 95%, 0.5% 98%)",
          backgroundImage: texture,
          backgroundColor: ivory,
          color: ink,
        }}
      >
        <div
          style={{
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: 4,
            color: red,
            ...lineClamp(1),
          }}
        >
          {section}
        </div>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 700,
            fontSize: 78,
            letterSpacing: -4.6,
            lineHeight: 0.97,
            marginTop: 10,
            whiteSpace: "pre-line",
            overflowWrap: "anywhere",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};

export const NewspaperTear: React.FC<Props> = ({ data = {} }) => {
  const k = useTween();
  const rip = k(TEAR_AT, TEAR_AT + dur.slow + dur.quick, 0, 1, ease.inOut);
  const pull = k(PULL_AT, PAPER_END, 0, 1, ease.inOut);

  return (
    <CollageStage len={HOLD_AT}>
      <AbsoluteFill
        name="Mặt sau bìa báo"
        style={{
          overflow: "hidden",
          backgroundImage: texture,
          backgroundColor: red,
        }}
      >
        <div
          style={{
            ...box(0, 442, 465, 378),
            backgroundImage: `radial-gradient(circle, ${mau.bg}77 1.5px, transparent 2.4px)`,
            backgroundSize: "8px 8px",
            opacity: 0.34,
            maskImage: "linear-gradient(95deg, black 14%, transparent 91%)",
          }}
        />
        <Photo src={data.photo ?? defaultPhoto} position={data.photoPosition} />
        {rip === 0 ? (
          <Newspaper />
        ) : (
          <>
            <TornPiece left rip={rip} pull={pull} />
            <TornPiece left={false} rip={rip} pull={pull} />
          </>
        )}
        <Headline
          title={data.headline ?? "Bên dòng sông\nSài Gòn"}
          section={data.section ?? "ĐÔ THỊ"}
        />
      </AbsoluteFill>
    </CollageStage>
  );
};
