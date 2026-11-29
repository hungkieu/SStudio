// intro-cabinet · CabinetReveal · 5s · 1080×1080
// Ngăn kéo trượt ra, một trang hồ sơ bay lên, rồi tủ thu nhỏ về bên trái.
// Danh mục + cách dùng: shared/shots/catalog.json, hướng dẫn: shared/shots/README.md
import { AbsoluteFill } from "remotion";
import { dur, ease, useTween } from "../../motion";
import { Khung, mau } from "../chung";

type Props = {
  readonly title?: string;
  readonly sub?: string;
  readonly data?: readonly string[];
};

const UNLATCH_AT = dur.base;
const DRAWER_AT = UNLATCH_AT + dur.quick;
const DRAWER_END = DRAWER_AT + dur.slow + dur.quick;
const PAGE_AT = DRAWER_END + dur.quick;
const REFRAME_AT = PAGE_AT + dur.base;
const HOLD_AT = REFRAME_AT + dur.slow + dur.base + dur.quick;

const WIDTH = 306;
const HEIGHT = 380;
const DEPTH = 260;
const TRAVEL = 230;
const DRAWER_TOP = 250;
const PAGE_WIDTH = 310;
const PAGE_HEIGHT = 410;

// Khi cần thêm màu, cho mỗi bảng màu điều khiển tủ, giấy và nền qua một prop tùy chọn.
// Giữ bảng hiện tại làm mặc định. Kiểm mép ngăn với nền và nét chữ trên giấy.
const metal = `color-mix(in srgb, ${mau.series[1]} 26%, ${mau.muted})`;
const rim = `color-mix(in srgb, ${metal} 66%, ${mau.ink})`;
const paper = `color-mix(in srgb, ${mau.ink} 64%, ${mau.mapInk})`;

// Phối cảnh xiên đặt mặt hông bên trái, trục kéo ngăn xuống bên phải.
const point = (x: number, height: number, depth: number) => ({
  x: 435 + 0.89 * x + 0.62 * depth,
  y: 810 - height - 0.34 * x + 0.56 * depth,
});

const front = (
  left: number,
  right: number,
  bottom: number,
  top: number,
  z: number,
) => [
  point(left, bottom, z),
  point(right, bottom, z),
  point(right, top, z),
  point(left, top, z),
];

const side = (
  x: number,
  bottom: number,
  top: number,
  back: number,
  fore: number,
) => [
  point(x, bottom, back),
  point(x, bottom, fore),
  point(x, top, fore),
  point(x, top, back),
];

const shelf = (
  left: number,
  right: number,
  back: number,
  fore: number,
  height: number,
) => [
  point(left, height, back),
  point(right, height, back),
  point(right, height, fore),
  point(left, height, fore),
];

const Face = ({
  points,
  background,
  opacity,
}: {
  readonly points: readonly ReturnType<typeof point>[];
  readonly background: string;
  readonly opacity?: number;
}) => {
  const left = Math.min(...points.map(({ x }) => x));
  const top = Math.min(...points.map(({ y }) => y));
  const width = Math.max(...points.map(({ x }) => x)) - left;
  const height = Math.max(...points.map(({ y }) => y)) - top;
  const clip = points
    .map(({ x, y }) => `${x - left}px ${y - top}px`)
    .join(", ");
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height,
        background,
        opacity,
        clipPath: `polygon(${clip})`,
      }}
    />
  );
};

const TAB_OFFSETS = [178, 137, 96, 55] as const;

const Cabinet = ({
  open,
  reframe,
}: {
  readonly open: number;
  readonly reframe: number;
}) => (
  <AbsoluteFill
    name="Tủ và ngăn kéo"
    style={{
      transformOrigin: "560px 570px",
      transform: `translate(${-232 * reframe}px, ${28 * reframe}px) scale(${1 - 0.36 * reframe})`,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 250,
        top: 766,
        width: 630,
        height: 198,
        background: `radial-gradient(ellipse, ${mau.bg} 13%, ${mau.bg}00 71%)`,
      }}
    />
    <Face
      points={side(0, 0, HEIGHT, -DEPTH, 0)}
      background={`linear-gradient(142deg, ${metal}, ${mau.muted} 42%, ${mau.bg})`}
    />
    <Face
      points={shelf(0, WIDTH, -DEPTH, 0, HEIGHT)}
      background={`linear-gradient(145deg, ${rim}, ${metal})`}
    />
    <Face
      points={front(0, WIDTH, 0, HEIGHT, 0)}
      background={`linear-gradient(130deg, ${metal}, ${mau.muted})`}
    />
    <Face
      points={front(0, WIDTH, HEIGHT - 3, HEIGHT, 0)}
      background={rim}
      opacity={0.65}
    />
    <Face
      points={front(11, WIDTH - 11, 13, DRAWER_TOP + 10, 0)}
      background={`linear-gradient(150deg, ${mau.bg} 20%, ${mau.muted})`}
    />
    <Face
      points={front(13, WIDTH - 13, 13, 18, 0)}
      background={rim}
      opacity={0.42}
    />

    {open > 0 && (
      <>
        <Face points={side(WIDTH - 14, 19, 162, 0, open)} background={metal} />
        <Face
          points={shelf(14, WIDTH - 14, 0, open, 32)}
          background={mau.muted}
        />
        {TAB_OFFSETS.map((offset, index) => {
          const z = open - offset;
          return (
            z > 0 && (
              <Face
                key={offset}
                points={front(41, WIDTH - 40, 43, 202 + index * 8, z)}
                background={`linear-gradient(155deg, ${index % 2 === 0 ? paper : mau.mapInk}, ${rim})`}
                opacity={Math.min(1, z / 25)}
              />
            )
          );
        })}
        <Face
          points={side(14, 18, 132, 0, open)}
          background={`linear-gradient(150deg, ${rim}, ${metal} 36%, ${mau.muted})`}
        />
        <Face
          points={side(14, 129, 132, 0, open)}
          background={rim}
          opacity={0.8}
        />
      </>
    )}

    <Face
      points={front(14, WIDTH - 14, 17, DRAWER_TOP, open)}
      background={rim}
    />
    <Face
      points={front(17, WIDTH - 17, 20, DRAWER_TOP - 3, open)}
      background={`linear-gradient(145deg, ${metal}, ${mau.muted})`}
    />
    <Face
      points={front(104, 202, 101, 136, open)}
      background={mau.bg}
      opacity={0.85}
    />
    <Face points={front(111, 195, 122, 135, open)} background={rim} />
    <Face points={front(116, 190, 158, 181, open)} background={metal} />
    <Face
      points={front(120, 186, 161, 178, open)}
      background={paper}
      opacity={0.8}
    />
  </AbsoluteFill>
);

const SOURCE = point(150, 250, TRAVEL - 103);
const DESTINATION = { x: 788, y: 574 };

const Document = ({ heading }: { readonly heading?: string }) => {
  const k = useTween();
  const progress = k(PAGE_AT, HOLD_AT, 0, 1, ease.inOut);
  const arc = Math.sin(Math.PI * progress);
  const x = SOURCE.x + (DESTINATION.x - SOURCE.x) * progress;
  const y = SOURCE.y + (DESTINATION.y - SOURCE.y) * progress - 190 * arc;

  return (
    <div
      style={{
        position: "absolute",
        left: x - PAGE_WIDTH / 2,
        top: y - PAGE_HEIGHT / 2,
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
        opacity: k(PAGE_AT, PAGE_AT + dur.quick),
        transform: `perspective(800px) rotate(${-18 * (1 - progress)}deg) rotateX(${30 * (1 - progress) - 15 * arc}deg) scale(${0.36 + 0.64 * progress})`,
        filter: `drop-shadow(0 19px 24px ${mau.bg}ba)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 4,
          clipPath: "polygon(0 0, 89% 0, 100% 8.3%, 100% 100%, 0 100%)",
          background: `linear-gradient(145deg, ${paper} 54%, ${mau.mapInk})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 34,
            height: 34,
            clipPath: "polygon(0 0, 100% 100%, 0 100%)",
            background: `color-mix(in srgb, ${paper} 76%, ${metal})`,
          }}
        />
        {heading ? (
          <div
            style={{
              position: "absolute",
              top: 39,
              left: 32,
              right: 38,
              color: mau.bg,
              fontSize: 25,
              fontWeight: 800,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {heading}
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              left: 32,
              top: 51,
              width: 128,
              height: 10,
              borderRadius: 3,
              background: metal,
            }}
          />
        )}
        {[
          [112, 240],
          [137, 209],
          [192, 224],
          [217, 183],
          [277, 231],
          [302, 194],
          [348, 148],
        ].map(([top, width]) => (
          <div
            key={top}
            style={{
              position: "absolute",
              left: 32,
              top,
              width,
              height: 6,
              borderRadius: 3,
              background: mau.muted,
              opacity: 0.32,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export const CabinetReveal: React.FC<Props> = ({
  title = "",
  sub = "",
  data = [],
}) => {
  const k = useTween();
  const open =
    k(UNLATCH_AT, DRAWER_AT, 0, 14) +
    k(DRAWER_AT, DRAWER_END, 0, TRAVEL - 14, ease.inOut);

  return (
    <Khung title={title} sub={sub} len={HOLD_AT}>
      <AbsoluteFill
        name="Mở tủ hồ sơ"
        style={{
          background: `radial-gradient(ellipse at 50% 59%, ${mau.series[1]}22, transparent 64%)`,
        }}
      >
        <Cabinet
          open={open}
          reframe={k(REFRAME_AT, HOLD_AT, 0, 1, ease.inOut)}
        />
        <Document heading={data[0]} />
      </AbsoluteFill>
    </Khung>
  );
};
