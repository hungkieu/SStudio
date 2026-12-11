// Cảnh theo nhịp của 0007, khoá "<cụm>-<câu bắt đầu>" khớp beats.ts.
// Nhịp "shot:<id>" dùng shot chung trong shared/shots (giữ khung cuối khi nhịp dài hơn 5 s); nhịp "hinh" là cảnh riêng dựng bằng shared/collageKit.
// Điểm nhấn rơi đúng câu: c(i, +giây) = lúc câu i bắt đầu, tính trong nhịp. Ảnh ChatGPT chưa có thì vật vẽ tạm ở draw.tsx.
import type { FC, ReactNode } from "react";
import {
  AbsoluteFill,
  Freeze,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import bank from "../../../shared/assets/img/quay-ngan-hang.png";
import price from "../../../shared/assets/img/bang-gia.png";
import lock from "../../../shared/assets/img/khoa.png";
import clock from "../../../shared/assets/img/dong-ho.png";
import ledger from "../../../shared/assets/img/so-ghi-chep.png";
import soup from "../../../shared/footage/pouring-soup-into-bowl-pexels-11507519.jpg";
import textile from "../../../shared/footage/textile-factory-workers-operating-machinery-pexels-31090812.jpg";
import weaver from "../../../shared/footage/asian-woman-working-in-traditional-factory-pexels-18882074.jpg";
import port from "../../../shared/footage/panoramic-view-of-hamburg-container-terminal-pexels-29278107.jpg";
import { LogoKinhTe88 } from "../../../shared/brand/LogoKinhTe88";
import {
  Burst,
  Count,
  In,
  Photo,
  Rip,
  Prop,
  Stage,
  Tag,
  useCue,
  useSec,
  Walk,
  Words,
} from "../../../shared/collageKit";
import { ease, useTween } from "../../../shared/motion";
import {
  ClueAssembly,
  CoinStacks,
  ControlGhost,
  FloorBunching,
  MoneyPipes,
  NewspaperTear,
  PaperCast,
  PaperFloor,
} from "../../../shared/shots";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import {
  PaperPerson,
  type Kind,
  type Pose,
} from "../../../shared/shots/intro/paperPerson";
import {
  Balance,
  Cloud,
  Crate,
  Envelope,
  FastFood,
  FloorBar,
  GOLD,
  Island,
  Plate,
  RedFrame,
  ShopFace,
  Shutter,
  Star,
  Tin,
} from "./draw";
import { RiverStage } from "./river";

const Hold = ({ children }: { readonly children: ReactNode }) =>
  useCurrentFrame() < 150 ? children : <Freeze frame={149}>{children}</Freeze>;
// Chèn shot ảnh cắt ghép 5 s vào cảnh, từ giây `at` của nhịp; ngoài khoảng đó là cảnh thường.
const Insert = ({
  at = 0,
  shot,
  children,
}: {
  readonly at?: number;
  readonly shot: ReactNode;
  readonly children: ReactNode;
}) => {
  const f = useCurrentFrame();
  const fps = useVideoConfig().fps;
  const a = Math.round(at * fps);
  // Shot nền đỏ, cảnh giấy nền xanh: đổi nền thì xé giấy (đầu nhịp do Video.tsx lo).
  return (
    <>
      {f >= a && f < a + 150 ? null : (
        <Rip kind={1} at={a > 0 || f >= 150 ? (a + 150) / fps : -1}>
          {children}
        </Rip>
      )}
      <Sequence from={a} durationInFrames={150} layout="none">
        <Rip kind={0} at={a > 0 ? 0 : -1}>
          <Hold>{shot}</Hold>
        </Rip>
      </Sequence>
    </>
  );
};
const COL = [collage.red, collage.ivory, collage.paper];
const KINDS: Kind[] = ["dau-bep", "nu", "nam", "nu", "nam"];
const Col = ({
  gap = 24,
  children,
}: {
  readonly gap?: number;
  readonly children: ReactNode;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap,
    }}
  >
    {children}
  </div>
);
const Row = ({
  gap = 18,
  children,
}: {
  readonly gap?: number;
  readonly children: ReactNode;
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      gap,
    }}
  >
    {children}
  </div>
);
// Hàng người giấy; op(i) = độ rõ, dy(i) = dịch dọc.
const Crew = ({
  n = 5,
  h = 200,
  op = () => 1,
  dy = () => 0,
  pose = "idle",
  kinds = KINDS,
  gap = 18,
}: {
  readonly n?: number;
  readonly h?: number;
  readonly op?: (i: number) => number;
  readonly dy?: (i: number) => number;
  readonly pose?: Pose;
  readonly kinds?: readonly Kind[];
  readonly gap?: number;
}) => (
  <Row gap={gap}>
    {Array.from({ length: n }, (_, i) => (
      <div
        key={i}
        style={{ opacity: op(i), transform: `translateY(${dy(i)}px)` }}
      >
        <PaperPerson
          height={h}
          color={COL[i % 3]}
          kind={kinds[i % kinds.length]}
          pose={pose}
          seed={i}
        />
      </div>
    ))}
  </Row>
);
const Ask = ({
  at,
  children = "?",
}: {
  readonly at: number;
  readonly children?: ReactNode;
}) => (
  <In at={at} from="pop">
    <Tag color={collage.red} size={60}>
      {children}
    </Tag>
  </In>
);

// ── Năm ống tiền ──
const pipes =
  (focus?: number): FC =>
  () => (
    <Hold>
      <MoneyPipes data={{ title: "", focus }} />
    </Hold>
  );
const even = [
  { label: "Giá", weight: 0.6, icon: price },
  { label: "Lãi", weight: 0.6, icon: bank },
  { label: "Giờ làm", weight: 0.6, icon: clock },
  { label: "Cho nghỉ", weight: 0.6, icon: lock },
  { label: "Phi chính thức", weight: 0.6, icon: ledger },
];
const quan =
  (pose: "idle" | "nod"): FC =>
  () => (
    <Hold>
      <PaperCast
        data={{ title: "", people: KINDS.map((kind) => ({ kind, pose })) }}
      />
    </Hold>
  );
const PA = {
  label: "Pennsylvania",
  before: 23.33,
  after: 21.17,
  note: "Giữ nguyên",
};
const NJ = {
  label: "New Jersey",
  before: 20.44,
  after: 21.03,
  note: "Tăng lương",
};

// ── B01 ──

// ── B03 ──
const B03_1 = () => {
  const c = useCue();
  const blend = useTween()(c(1, 0.2), c(1, 1));
  return (
    <Stage gap={60}>
      <In>
        <Photo src={soup} w={560} pos="30% 50%" />
      </In>
      <PaperPerson
        height={300}
        kind="dau-bep"
        color={collage.ivory}
        pose="think"
        blend={blend}
      />
      <PaperPerson height={280} kind="nu" color={collage.red} seed={2} />
      <Ask at={c(2)} />
    </Stage>
  );
};

const B03_10 = () => {
  const c = useCue();
  return (
    <Stage gap={90}>
      <In>
        <Prop n="so-tay-luat" w={340} />
      </In>
      <Col gap={10}>
        <In at={c(11, 0.4)} from="pop">
          <Star s={90} />
        </In>
        <PaperPerson height={300} kind="dau-bep" color={collage.ivory} />
      </Col>
      <In at={c(11, 0.9)} from="right">
        <Tag color={collage.red}>Chủ không tự đặt lương?</Tag>
      </In>
    </Stage>
  );
};

// ── B04 ──

const B04_8 = () => {
  const c = useCue();
  const t = useSec();
  const calm = useTween()(c(9), c(9, 2.5));
  return (
    <Stage>
      <Balance
        tilt={14 * Math.sin(t * 2.6) * (1 - calm)}
        left={<PaperPerson height={170} pose="sad" color={collage.red} />}
        right={
          <PaperPerson
            height={170}
            pose="cheer"
            color={collage.ivory}
            seed={2}
          />
        }
      />
    </Stage>
  );
};

const B04_10 = () => {
  const c = useCue();
  const tilt = useTween()(c(11), c(11, 1), 0, 4);
  return (
    <Stage gap={80}>
      <Col gap={30}>
        <In at={c(10, 0.2)} from="down">
          <Prop n="huy-chuong" w={220} />
        </In>
        <In at={c(10, 0.8)} from="pop">
          <Tag>Nobel 2021</Tag>
        </In>
      </Col>
      <Balance w={460} tilt={tilt} />
      <Col gap={26}>
        <In at={c(11, 0.6)} from="pop">
          <Tag color={collage.red}>Giảm một chút</Tag>
        </In>
        <In at={c(13, 0.2)} from="pop">
          <Tag size={38}>khi tăng vừa phải</Tag>
        </In>
      </Col>
    </Stage>
  );
};

// ── B05 ──
const B05_4 = () => {
  const c = useCue();
  const k = useTween();
  return (
    <Stage gap={70}>
      <Col gap={16}>
        {[0, 1, 2, 3].map((r) => (
          <Row key={r} gap={12}>
            {Array.from({ length: 8 }, (_, i) => {
              const at = c(4, 0.1 + (r * 8 + i) * 0.04);
              return (
                <div
                  key={i}
                  style={{
                    opacity: k(at, at + 0.2),
                    transform: `translateY(${k(at, at + 0.4, -40, 0)}px)`,
                  }}
                >
                  <Col gap={0}>
                    <div
                      style={{
                        opacity: k(
                          c(5, (r * 8 + i) * 0.02),
                          c(5, 0.3 + (r * 8 + i) * 0.02),
                        ),
                      }}
                    >
                      <Prop n="tien-xu" w={34} />
                    </div>
                    <Plate w={96} />
                  </Col>
                </div>
              );
            })}
          </Row>
        ))}
      </Col>
      <Col gap={26}>
        <In at={c(4, 1.2)} from="pop">
          <Num text="≈ 3.900" at={c(4, 1.2)} unit="đĩa / tháng" size={72} />
        </In>
        <In at={c(5, 0.6)} from="pop">
          <Tag color={collage.red}>+500 đ/đĩa</Tag>
        </In>
        <In at={c(6, 0.2)} from="pop">
          <Prop n="tui-tien" w={170} />
        </In>
      </Col>
    </Stage>
  );
};

const B05_7 = () => {
  const c = useCue();
  const k = useTween();
  const step = (at: number, icon: ReactNode, label: string, key: number) => (
    <In key={key} at={at} from="up">
      <Col gap={18}>
        <div
          style={{
            transform: `scale(${1 + 0.12 * (k(at, at + 0.3) - k(at + 1.2, at + 1.6))})`,
          }}
        >
          {icon}
        </div>
        <Tag size={36} tilt={0}>
          {label}
        </Tag>
      </Col>
    </In>
  );
  const out = k(c(11, 0.6), c(11, 1.6), 0, 140);
  return (
    <Stage gap={80}>
      {step(
        c(7),
        <Prop n="ket-tien" w={190} fb={<Prop n="quay-ngan-hang" w={190} />} />,
        "Lãi",
        0,
      )}
      {step(c(8), <Prop n="dong-ho" w={180} />, "Giờ làm", 1)}
      {step(c(10), <Shutter w={200} />, "Cho nghỉ", 2)}
      {step(
        c(11),
        <Row gap={10}>
          <RedFrame>
            <PaperPerson height={150} color={collage.ivory} />
          </RedFrame>
          <div
            style={{
              transform: `translateX(${out}px)`,
              opacity: 1 - out / 280,
            }}
          >
            <PaperPerson
              height={150}
              color={collage.red}
              pose={out > 0 && out < 140 ? "walk" : "idle"}
              seed={4}
            />
          </div>
        </Row>,
        "Không hợp đồng",
        3,
      )}
    </Stage>
  );
};

// ── B06 ──
const B06_1: FC = () => (
  <Hold>
    <MoneyPipes
      data={{
        title: "",
        items: even.map((x, i) => ({ ...x, weight: i < 3 ? 0.35 : 0.95 })),
      }}
    />
  </Hold>
);

const Panel = ({
  at,
  n,
  children,
}: {
  readonly at: number;
  readonly n: number;
  readonly children: ReactNode;
}) => (
  <In at={at} from="up" style={{ flex: 1 }}>
    <Col gap={26}>
      <div
        style={{
          height: 380,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
      <Tag size={44} color={collage.red} tilt={0}>
        {n}
      </Tag>
    </Col>
  </In>
);
const B06_3 = () => {
  const c = useCue();
  const k = useTween();
  const rise = k(c(3, 1), c(3, 2.2), 0, 90);
  const push = k(c(4, 1), c(4, 1.8), 0, 160) - k(c(4, 2), c(4, 2.8), 0, 160);
  return (
    <Stage gap={40}>
      <Panel at={c(3)} n={1}>
        <Col gap={0}>
          <div style={{ transform: `translateY(${-rise}px)`, zIndex: 1 }}>
            <FloorBar w={330} />
          </div>
          <Crew n={3} h={190} />
        </Col>
      </Panel>
      <Panel at={c(4)} n={2}>
        <Row gap={20}>
          <Prop n="xuong-may" w={230} fb={<Prop n="nha-may" w={230} />} />
          <div style={{ transform: `translateX(${push}px)` }}>
            <Crate w={110} />
          </div>
        </Row>
      </Panel>
      <Panel at={c(5)} n={3}>
        <Col gap={20}>
          <Row gap={8}>
            <RedFrame show={k(c(5, 0.5), c(5, 1))}>
              <Crew n={4} h={110} gap={8} />
            </RedFrame>
            <Crew
              n={6}
              h={110}
              gap={8}
              op={() => 1 - 0.55 * k(c(6), c(6, 0.6))}
              kinds={["nam", "nu", "cong-nhan", "nguoi-gia", "nu", "nam"]}
            />
          </Row>
          <In at={c(6, 0.4)} from="pop">
            <Tag size={36}>Hơn 60% phi chính thức</Tag>
          </In>
        </Col>
      </Panel>
    </Stage>
  );
};

const Btn = ({
  label,
  red = false,
}: {
  readonly label: string;
  readonly red?: boolean;
}) => (
  <div
    style={{
      ...paperSurface(red ? collage.red : collage.ivory),
      color: red ? collage.ivory : collage.ink,
      borderRadius: 60,
      padding: "22px 54px",
      fontFamily: collage.serif,
      fontWeight: 700,
      fontSize: 56,
      lineHeight: 1.2,
      filter: collage.shadow,
      display: "flex",
      alignItems: "center",
      gap: 20,
    }}
  >
    {label}
  </div>
);
// Giữa video nhắc thích, đăng ký (cảnh sông trống ở cuối đã bỏ theo góp ý 10/12).
const B06_9 = () => {
  const c = useCue();
  const t = useSec();
  const bounce = (at: number) =>
    1 +
    0.08 *
      Math.max(0, Math.sin((t - at) * 7)) *
      (t > at && t < at + 1.4 ? 1 : 0);
  return (
    <Stage gap={50}>
      <In at={c(9, 0.2)} from="pop">
        <div style={{ transform: `scale(${bounce(c(9, 0.5))})` }}>
          <Btn label="Thích" />
        </div>
      </In>
      <In at={c(9, 0.6)} from="pop">
        <div style={{ transform: `scale(${bounce(c(9, 1.1))})` }}>
          <Btn label="Đăng ký" red />
        </div>
      </In>
      <In at={c(9, 1)} from="pop">
        <Star s={80} />
      </In>
    </Stage>
  );
};

// ── B07 ──
const B07_1 = () => {
  const c = useCue();
  const k = useTween();
  const cloud = k(c(3), c(4, 1.5), -1500, 1500, ease.inOut); // bắt đầu và kết thúc hẳn ngoài khung
  const shrink = k(c(3, 1.5), c(3, 3));
  return (
    <Stage dir="column" gap={36}>
      <div style={{ transform: `translateX(${cloud}px)` }}>
        <Cloud w={320} />
      </div>
      <Row gap={40}>
        <FastFood w={300} />
        <Crew n={5} h={190} op={(i) => (i >= 3 ? 1 - shrink : 1)} />
      </Row>
      <div
        style={{
          width: 900,
          height: 14,
          background: collage.paleBlue,
          display: "flex",
        }}
      >
        <div style={{ width: `${k(0, c(5)) * 100}%`, background: GOLD }} />
      </div>
      <Ask at={c(4, 1.2)} />
    </Stage>
  );
};

const B07_9 = () => {
  const c = useCue();
  const t = useSec();
  const shake = (at: number) =>
    t > at && t < at + 0.6 ? 10 * Math.sin(t * 60) : 0;
  const k = useTween();
  return (
    <Stage gap={90}>
      <div
        style={{ transform: `rotate(${shake(c(9, 0.3)) + shake(c(9, 3))}deg)` }}
      >
        <Prop n="dien-thoai" w={200} />
      </div>
      <div
        style={{
          transform: `rotateX(${(k(c(9, 1.2), c(9, 2.6)) * 720) % 360}deg)`,
        }}
      >
        <Prop n="lich" w={240} />
      </div>
      <Col gap={26}>
        <In at={c(9, 0.6)} from="pop">
          <Num text="410" at={c(9, 0.6)} unit="cửa hàng" />
        </In>
        <In at={c(9, 2.8)} from="pop">
          <Tag>Trước · 8 tháng sau</Tag>
        </In>
      </Col>
    </Stage>
  );
};

// ── B08 ──
const B08_9 = () => {
  const c = useCue();
  const more = useTween()(c(9, 1.5), c(9, 2.3));
  return (
    <Stage gap={140}>
      <Col gap={24}>
        <Row gap={20}>
          {[0, 1].map((i) => (
            <FastFood key={i} w={170} />
          ))}
        </Row>
        <Crew n={3} h={170} kinds={["nam", "nu", "nam"]} />
      </Col>
      <Col gap={24}>
        <In at={c(9, 0.6)} from="pop">
          <Tag color={collage.red}>Phải tăng lương</Tag>
        </In>
        <Row gap={20}>
          {[0, 1].map((i) => (
            <FastFood key={i} w={170} />
          ))}
        </Row>
        <Row gap={18}>
          <Crew n={3} h={170} kinds={["nu", "nam", "nu"]} />
          <div
            style={{
              opacity: more,
              transform: `translateY(${(1 - more) * 60}px)`,
            }}
          >
            <PaperPerson height={170} color={GOLD} kind="nam" pose="cheer" />
          </div>
        </Row>
      </Col>
    </Stage>
  );
};

// ── B09 ──
const B09_1 = () => {
  const c = useCue();
  const k = useTween();
  const t = useSec();
  const left = k(c(2, 0.5), c(2, 1.3), 0, -14);
  const back = k(c(3, 0.6), c(3, 1.6));
  const wobble = back > 0 && back < 1 ? 4 * Math.sin(t * 9) : 0;
  return (
    <Stage gap={60}>
      <In at={c(2, 0.6)} from="pop">
        <Num text="230" at={c(2, 0.6)} unit="cửa hàng" size={64} />
      </In>
      <Balance
        tilt={left * (1 - back) + wobble}
        left={
          <In at={c(2)} from="down">
            <Prop n="so-ghi-chep" w={120} />
          </In>
        }
        right={
          <In at={c(3)} from="down">
            <Prop n="xap-giay" w={170} />
          </In>
        }
      />
      <In at={c(3, 0.6)} from="pop">
        <Tag color={collage.red}>Dữ liệu chính phủ</Tag>
      </In>
    </Stage>
  );
};

const B09_6 = () => {
  const c = useCue();
  const t = useSec();
  return (
    <Stage gap={90}>
      <Balance w={380} />
      <div style={{ opacity: 0.5 + 0.5 * Math.sin(t * 6) }}>
        <Star s={110} />
      </div>
      <Ask at={c(7, 0.3)} />
    </Stage>
  );
};

// ── B10 ──
// Xưởng duy nhất, hàng công nhân cầm phong bì; thick(i) độ dày phong bì, op(i) độ rõ.
const Mill = ({
  n = 5,
  thick,
  op = () => 1,
  floor = 0,
  floorUp = 0,
}: {
  readonly n?: number;
  readonly thick: (i: number) => number;
  readonly op?: (i: number) => number;
  readonly floor?: number;
  readonly floorUp?: number;
}) => (
  <Row gap={60}>
    <Prop n="xuong-may" w={380} fb={<Prop n="nha-may" w={380} />} />
    <Col gap={0}>
      <Row gap={16}>
        {Array.from({ length: n }, (_, i) => (
          <div key={i} style={{ opacity: op(i) }}>
            <Col gap={6}>
              <Envelope w={80} thick={thick(i)} />
              <PaperPerson
                height={170}
                color={COL[i % 3]}
                kind={i % 2 ? "nu" : "cong-nhan"}
                seed={i}
              />
            </Col>
          </div>
        ))}
      </Row>
      <div
        style={{
          opacity: floor,
          transform: `translate(${(1 - floor) * -600}px, ${-floorUp}px)`,
        }}
      >
        <FloorBar w={n * 106} />
      </div>
    </Col>
  </Row>
);
const B10_1 = () => (
  <Stage dir="column" gap={20}>
    <In>
      <Prop n="thi-tran" w={1100} h={330} />
    </In>
    <Mill n={4} thick={() => 0.2} />
  </Stage>
);
const B10_5 = () => {
  const c = useCue();
  const k = useTween();
  const swell = (i: number) =>
    0.2 + 0.6 * k(c(6, 0.3 + i * 0.12), c(6, 0.8 + i * 0.12));
  return (
    <Stage dir="column" gap={30}>
      <In at={c(5, 0.3)} from="pop">
        <Tag color={collage.red}>Người mới: lương cao hơn</Tag>
      </In>
      <Mill
        n={5}
        thick={(i) => (i === 4 ? 0.8 : swell(i))}
        op={(i) => (i === 4 ? k(c(5), c(5, 0.6)) : 1)}
      />
      <In at={c(8, 0.2)} from="pop">
        <Tag>Thuê ít, trả thấp</Tag>
      </In>
    </Stage>
  );
};
const B10_9 = () => {
  const c = useCue();
  const k = useTween();
  return (
    <Stage dir="column" gap={30}>
      <Mill
        n={6}
        thick={() => 0.55}
        floor={k(c(9), c(9, 1))}
        op={(i) =>
          i < 4 ? 1 : k(c(11, (i - 4) * 0.4), c(11, 0.6 + (i - 4) * 0.4))
        }
      />
      <In at={c(11, 1.2)} from="pop">
        <Tag color={collage.red}>Thuê thêm</Tag>
      </In>
    </Stage>
  );
};
const B10_12 = () => {
  const c = useCue();
  const draw = useTween()(c(14), c(14, 2.5));
  return (
    <Stage dir="column" gap={40}>
      <In at={c(12, 0.2)} from="pop">
        <Tag color={collage.red} size={56}>
          Độc quyền mua lao động
        </Tag>
      </In>
      <Row gap={0}>
        {[0, 1, 2].map((i) => (
          <Row key={i} gap={0}>
            {i ? (
              <svg
                width={260}
                height={40}
                viewBox="0 0 260 40"
                style={{ flex: "none" }}
              >
                <path
                  d="M10 20 L250 20"
                  stroke={collage.ivory}
                  strokeWidth={6}
                  strokeDasharray="14 12"
                  pathLength={1}
                  strokeDashoffset={0}
                  opacity={Math.min(1, draw * 3 - (i - 1))}
                />
              </svg>
            ) : null}
            <Prop n="nha-may" w={240} />
          </Row>
        ))}
      </Row>
      <Walk
        a={c(14)}
        b={c(14, 3)}
        x0={-420}
        x1={40}
        height={170}
        color={collage.ivory}
      />
    </Stage>
  );
};
const B10_15 = () => {
  const c = useCue();
  const k = useTween();
  const up = k(c(16), c(16, 1), 0, 300);
  return (
    <Stage dir="column" gap={30}>
      <Mill
        n={6}
        thick={() => 0.55}
        floor={1}
        floorUp={up}
        op={(i) =>
          i < 3
            ? 1
            : 1 -
              0.75 * k(c(16, 0.8 + (i - 3) * 0.2), c(16, 1.4 + (i - 3) * 0.2))
        }
      />
      <In at={c(16, 0.4)} from="pop">
        <Tag color={collage.red}>Quá ngưỡng</Tag>
      </In>
    </Stage>
  );
};

// ── B11 ──
const B11_1 = () => {
  const c = useCue();
  const t = useSec();
  return (
    <Stage gap={90}>
      <Col gap={10}>
        {Array.from({ length: 5 }, (_, r) => (
          <Row key={r} gap={10}>
            {Array.from({ length: 10 }, (_, i) => {
              const h = ((r * 10 + i) * 37) % 50;
              const lit = t > 0.3 + h * 0.08 && Math.sin(t * 5 + h) > -0.2;
              return (
                <div
                  key={i}
                  style={{
                    width: 70,
                    height: 56,
                    ...paperSurface(lit ? GOLD : collage.paleBlue),
                    clipPath: "polygon(4% 0, 100% 6%, 96% 100%, 0 94%)",
                  }}
                />
              );
            })}
          </Row>
        ))}
      </Col>
      <Col gap={30}>
        <In at={c(2, 1)} from="pop">
          <Tag color={collage.red} size={60}>
            138 lần tăng
          </Tag>
        </In>
        <In at={c(2, 1.8)} from="pop">
          <Tag>1979–2016</Tag>
        </In>
      </Col>
    </Stage>
  );
};
const B11_8 = () => {
  const c = useCue();
  const who = ["Card", "Angrist", "Imbens"];
  return (
    <Stage gap={80}>
      <In at={c(9, 0.2)} from="down">
        <Prop n="huy-chuong" w={240} />
      </In>
      <Row gap={50}>
        {who.map((n, i) => (
          <In key={n} at={i ? c(9, 0.8 + i * 0.3) : 0} from="up">
            <Col gap={16}>
              <PaperPerson
                height={260}
                kind="nhan-vien"
                color={COL[i]}
                seed={i}
                pose={i ? "idle" : "wave"}
              />
              <Tag size={38} tilt={0}>
                {n}
              </Tag>
            </Col>
          </In>
        ))}
      </Row>
    </Stage>
  );
};

// ── B12 ──
const B12_3 = () => {
  const c = useCue();
  const k = useTween();
  const split = k(c(5), c(5, 1), 0, 1, ease.inOut);
  return (
    <Stage dir="column" gap={30}>
      <In at={c(3, 0.2)} from="pop">
        <Tag color={collage.red}>Hungary 2001 · +60%</Tag>
      </In>
      <Prop n="tui-tien" w={200} />
      <Row gap={200}>
        <Col gap={20}>
          <div
            style={{
              transform: `translateX(${-100 * (1 - split)}px)`,
              opacity: split,
            }}
          >
            <Tag size={60}>¾</Tag>
          </div>
          <Crew n={4} h={170} kinds={["nam", "nu", "nguoi-gia", "tre-em"]} />
          <Tag size={34} tilt={0}>
            Khách trả qua giá
          </Tag>
        </Col>
        <Col gap={20}>
          <div style={{ opacity: k(c(6), c(6, 0.5)) }}>
            <Tag size={60} color={collage.red}>
              ¼
            </Tag>
          </div>
          <Prop n="ket-tien" w={170} fb={<Prop n="quay-ngan-hang" w={170} />} />
          <Tag size={34} tilt={0}>
            Chủ chịu
          </Tag>
        </Col>
      </Row>
    </Stage>
  );
};
const B12_7 = () => {
  const c = useCue();
  const k = useTween();
  const push = k(c(8, 0.2), c(8, 1), 0, 220) - k(c(9, 0.3), c(9, 1.1), 0, 220);
  return (
    <Stage gap={120}>
      <Col gap={20}>
        <Tag size={40}>Bán trong nước</Tag>
        <Photo src={soup} w={380} pos="30% 50%" />
        <Crew n={3} h={150} />
      </Col>
      <Col gap={20}>
        <Tag size={40} color={collage.red}>
          Xuất khẩu
        </Tag>
        <Row gap={30}>
          <Prop n="xuong-may" w={300} fb={<Prop n="nha-may" w={300} />} />
          <div style={{ transform: `translateX(${push}px)` }}>
            <Crate w={120} />
          </div>
        </Row>
        <Crew
          n={3}
          h={150}
          op={(i) => (i ? 1 - 0.7 * k(c(9, 1), c(9, 1.8)) : 1)}
          kinds={["cong-nhan", "nu", "cong-nhan"]}
        />
      </Col>
    </Stage>
  );
};
const B12_12 = () => {
  const c = useCue();
  const k = useTween();
  const dark = k(c(14), c(14, 0.6));
  const left = 10 - Math.round(6 * k(c(13), c(13, 2)));
  return (
    <Stage dir="column" gap={26}>
      <Island w={480} />
      <Row gap={60}>
        <Row gap={20}>
          <Prop n="nha-may" w={230} />
          <div
            style={{
              opacity: 1 - 0.7 * dark,
              filter: dark > 0.5 ? "grayscale(1) brightness(.5)" : undefined,
            }}
          >
            <Prop n="nha-may" w={230} />
          </div>
          <Tin w={110} />
        </Row>
        <Col gap={14}>
          <In at={c(13, 1.6)} from="pop">
            <Tag color={collage.red}>−58% công nhân</Tag>
          </In>
          <Crew
            n={10}
            h={90}
            gap={6}
            op={(i) => (i < left ? 1 : 0.15)}
            kinds={["cong-nhan", "nu"]}
          />
        </Col>
      </Row>
    </Stage>
  );
};
const B12_16 = () => {
  const c = useCue();
  return (
    <Stage gap={60}>
      <PaperPerson
        height={360}
        kind="dau-bep"
        color={collage.ivory}
        pose="shrug"
      />
      <Ask at={c(16, 0.4)}>Chủ bán cho ai?</Ask>
    </Stage>
  );
};

// ── B13 ──
const Hours = ({
  cut,
  thick,
  people = 1,
}: {
  readonly cut: number;
  readonly thick: number;
  readonly people?: number;
}) => (
  <Row gap={50}>
    <Crew n={people} h={220} kinds={["nhan-vien", "nu", "nam", "nu"]} />
    <Col gap={10}>
      <div style={{ width: 760, display: "flex" }}>
        <div
          style={{
            width: `${100 - cut}%`,
            height: 60,
            ...paperSurface(collage.paleBlue),
            backgroundImage: `repeating-linear-gradient(90deg, transparent 0 94px, ${collage.ink} 94px 98px)`,
          }}
        />
      </div>
      <Prop n="dong-ho" w={90} />
    </Col>
    <Envelope w={170} thick={thick} />
  </Row>
);
const B13_3 = () => {
  const c = useCue();
  const k = useTween();
  return (
    <Stage dir="column" gap={44}>
      <In at={c(3, 0.2)} from="pop">
        <Tag color={collage.red}>Seattle 2016 · $13/giờ</Tag>
      </In>
      <Hours
        cut={k(c(4, 0.3), c(4, 1.3), 0, 8)}
        thick={0.3 + 0.25 * k(c(7, 0.3), c(7, 1.2))}
      />
      <Row gap={40}>
        <In at={c(4, 1)} from="pop">
          <Tag>Giờ làm −6 đến −9%</Tag>
        </In>
        <In at={c(7, 1)} from="pop">
          <Tag color={collage.red}>+$10/tuần</Tag>
        </In>
      </Row>
    </Stage>
  );
};
const B13_9 = () => {
  const c = useCue();
  const k = useTween();
  return (
    <Stage dir="column" gap={44}>
      <In at={0.2} from="pop">
        <Tag color={collage.red}>Việt Nam 2012–2020 · ILO</Tag>
      </In>
      <Hours
        people={4}
        cut={k(c(12), c(12, 1), 0, 8)}
        thick={0.3 + 0.2 * k(c(10), c(10, 1))}
      />
      <Row gap={40}>
        <In at={c(11, 0.2)} from="pop">
          <Tag>Việc làm gần như không đổi</Tag>
        </In>
        <In at={c(12, 0.4)} from="pop">
          <Tag color={collage.red}>Giờ làm giảm</Tag>
        </In>
      </Row>
    </Stage>
  );
};

// ── B14 ──
const Road = ({
  c,
  end,
  stopAt,
}: {
  readonly c: (i: number, p?: number) => number;
  readonly end: boolean;
  readonly stopAt?: number;
}) => {
  const k = useTween();
  const closed = k(c(5, 0.2), c(5, 1.2));
  const draw = k(c(5, 1), c(6, 1));
  return (
    <Row gap={0}>
      <Row gap={14}>
        {[0, 1, 2].map((i) => (
          <Shutter key={i} w={150} p={i < 2 ? closed : 0} />
        ))}
      </Row>
      <Col gap={0}>
        <svg
          width={560}
          height={40}
          viewBox="0 0 560 40"
          style={{ flex: "none" }}
        >
          <path
            d="M10 20 L550 20"
            stroke={collage.ivory}
            strokeWidth={6}
            strokeDasharray="16 12"
            pathLength={1}
          />
          <rect
            x={10 + 540 * draw}
            y={0}
            width={560}
            height={40}
            fill={collage.blue}
          />
        </svg>
        <Walk
          a={c(5, 1)}
          b={stopAt ?? c(6, 1)}
          x0={-280}
          x1={stopAt ? 0 : 270}
          height={160}
          color={collage.red}
          pose={stopAt ? "shrug" : "idle"}
        />
      </Col>
      {end ? (
        <Col gap={10}>
          <Envelope w={110} thick={0.2 + 0.5 * k(c(6, 1), c(6, 1.8))} />
          <Prop n="nha-may" w={320} />
        </Col>
      ) : (
        <div style={{ width: 320 }} />
      )}
    </Row>
  );
};
const B14_3 = () => {
  const c = useCue();
  return (
    <Stage dir="column" gap={40}>
      <In at={c(3, 0.2)} from="pop">
        <Tag color={collage.red}>Đức 2015</Tag>
      </In>
      <Road c={c} end />
      <In at={c(6, 0.4)} from="pop">
        <Tag>Đi làm xa hơn</Tag>
      </In>
    </Stage>
  );
};
const B14_7 = () => {
  const c = useCue();
  const k = useTween();
  return (
    <Stage dir="column" gap={40}>
      <div style={{ opacity: 1 - k(c(9), c(9, 0.8)) }}>
        <In at={c(8, 0.2)} from="pop">
          <Tag>Tốt nếu có chỗ tốt hơn</Tag>
        </In>
      </div>
      <Road
        c={(i, p = 0) => (i === 5 ? -2 + p : i === 6 ? -1 + p : c(i, p))}
        end={false}
        stopAt={c(9, 0.6)}
      />
      <In at={c(9, 0.4)} from="pop">
        <Tag color={collage.red}>Xấu nếu không có</Tag>
      </In>
    </Stage>
  );
};

// ── B15 ──
const B15_2 = () => {
  const c = useCue();
  const k = useTween();
  const shrink = k(c(4, 0.3), c(4, 1.3));
  return (
    <Stage gap={140}>
      <Col gap={20}>
        <Tag size={40}>Vốn nước ngoài</Tag>
        <Prop n="nha-may" w={360} />
        <Crew n={4} h={150} kinds={["cong-nhan", "nu"]} />
      </Col>
      <Col gap={20}>
        <Tag size={40} color={collage.red}>
          Doanh nghiệp nhỏ trong nước
        </Tag>
        <div style={{ transform: `scaleX(${1 - 0.3 * shrink})` }}>
          <Prop n="xuong-may" w={300} fb={<ShopFace w={300} />} />
        </div>
        <Crew
          n={4}
          h={150}
          kinds={["nu", "nam"]}
          op={(i) => (i >= 2 ? 1 - shrink : 1)}
          dy={(i) => (i >= 2 ? 80 * shrink : 0)}
        />
        <In at={c(4, 1.4)} from="pop">
          <Tag color={collage.red}>−14% việc làm</Tag>
        </In>
      </Col>
    </Stage>
  );
};
const B15_9 = () => {
  const c = useCue();
  const k = useTween();
  const sweep = k(c(10), c(11, 1), -700, 700, ease.inOut);
  return (
    <Stage dir="column" gap={40}>
      <div style={{ transform: `translateX(${sweep}px)` }}>
        <Prop n="phieu-khao-sat" w={170} />
      </div>
      <Row gap={10}>
        <RedFrame>
          <Crew n={4} h={150} gap={10} />
        </RedFrame>
        <Crew
          n={6}
          h={150}
          gap={10}
          op={() => 0.45}
          kinds={["nam", "nu", "cong-nhan", "nguoi-gia", "nu", "tre-em"]}
        />
      </Row>
      <In at={c(11, 0.3)} from="pop">
        <Tag color={collage.red}>
          Số liệu thất nghiệp chỉ thấy người trong khung
        </Tag>
      </In>
    </Stage>
  );
};

// ── B16 ──
const HEIGHTS = [170, 200, 225, 250, 280, 300, 330, 360, 400];
const MEDIAN = 4;
const Ladder = ({
  lines = [],
  fog = 0,
  mark = 1,
}: {
  readonly lines?: readonly { f: number; label: string; red?: boolean }[];
  readonly fog?: number;
  readonly mark?: number;
}) => (
  <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "flex-end",
        gap: 22,
      }}
    >
      {HEIGHTS.map((h, i) => (
        <Col key={i} gap={8}>
          {i === MEDIAN ? (
            <div style={{ opacity: mark }}>
              <Star s={56} />
            </div>
          ) : null}
          <PaperPerson
            height={h}
            color={i === MEDIAN ? GOLD : COL[i % 3]}
            kind={i % 2 ? "nu" : "nam"}
            seed={i}
          />
        </Col>
      ))}
      {lines.map((l) => (
        <div
          key={l.label}
          style={{
            position: "absolute",
            left: -20,
            right: -20,
            bottom: HEIGHTS[MEDIAN] * l.f,
            borderTop: `6px dashed ${l.red ? collage.red : collage.ivory}`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: -40,
          right: -40,
          top: 0,
          height: 160,
          background: `linear-gradient(180deg, ${collage.ivory}, transparent)`,
          opacity: fog,
        }}
      />
    </div>
    <Col gap={20}>
      {lines.map((l) => (
        <Tag
          key={l.label}
          size={36}
          color={l.red ? collage.red : collage.ivory}
        >
          {l.label}
        </Tag>
      ))}
    </Col>
  </div>
);
const B16_1 = () => {
  const c = useCue();
  const mark = useTween()(c(2, 1), c(2, 1.6));
  return (
    <Stage dir="column" gap={40}>
      <Ladder mark={mark} />
      <In at={c(2, 1.8)} from="pop">
        <Tag color={collage.red}>Lương trung vị</Tag>
      </In>
    </Stage>
  );
};
const B16_3 = () => {
  const c = useCue();
  const k = useTween();
  const hu = k(c(3, 0.8), c(3, 2.2), 0.35, 0.55);
  const vn = k(c(4, 0.3), c(4, 1.2));
  return (
    <Stage>
      <Ladder
        lines={[
          { f: hu, label: `Hungary ${Math.round(hu * 100)}%` },
          ...(vn > 0
            ? [{ f: 0.6 * vn, label: "Việt Nam ~60%", red: true }]
            : []),
        ]}
      />
    </Stage>
  );
};
const B16_7 = () => {
  const c = useCue();
  const fog = useTween()(c(8), c(8, 1.2));
  return (
    <Stage dir="column" gap={30}>
      <In at={c(8, 0.6)} from="pop">
        <Tag color={collage.red}>Ngưỡng an toàn?</Tag>
      </In>
      <Ladder
        lines={[
          { f: 0.55, label: "Hungary 55%" },
          { f: 0.6, label: "Việt Nam ~60%", red: true },
        ]}
        fog={fog}
      />
    </Stage>
  );
};

// ── B17 ──
const Ruler = () => (
  <div
    style={{
      width: 200,
      height: 54,
      background: GOLD,
      backgroundImage: `repeating-linear-gradient(90deg, ${collage.ink} 0 3px, transparent 3px 20px)`,
      backgroundSize: "100% 40%",
      backgroundRepeat: "no-repeat",
      filter: collage.shadow,
    }}
  />
);
const Pinned = ({
  at,
  children,
}: {
  readonly at: number;
  readonly children: ReactNode;
}) => {
  const k = useTween();
  return (
    <div
      style={{
        transform: `perspective(900px) rotateX(${(1 - k(at, at + 0.6)) * 90}deg)`,
        transformOrigin: "50% 0",
      }}
    >
      <div
        style={{
          width: 340,
          height: 340,
          ...paperSurface(),
          filter: collage.shadow,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: collage.red,
          }}
        />
        {children}
      </div>
    </div>
  );
};
const B17_7 = () => {
  const c = useCue();
  return (
    <Stage gap={60}>
      <Pinned at={c(8)}>
        <Ruler />
      </Pinned>
      <Pinned at={c(9)}>
        <Crate w={150} />
      </Pinned>
      <Pinned at={c(10)}>
        <RedFrame>
          <PaperPerson height={150} color={collage.blue} />
        </RedFrame>
      </Pinned>
    </Stage>
  );
};
const B17_11 = () => {
  const c = useCue();
  return (
    <Stage gap={60}>
      <PaperPerson height={340} color={collage.red} pose="hold" />
      <Prop n="dien-thoai" w={200} />
      <Col gap={30}>
        <In at={c(11, 0.4)} from="left">
          <Tag size={46}>Lương bạn có đổi không?</Tag>
        </In>
        <In at={c(12, 0.3)} from="pop">
          <Tag color={collage.red} size={50}>
            Bình luận
          </Tag>
        </In>
      </Col>
    </Stage>
  );
};
const B17_13 = () => {
  const c = useCue();
  return (
    <Stage dir="column" gap={70}>
      <In at={0.2} from="pop">
        <LogoKinhTe88 h={150} ink={collage.ivory} />
      </In>
      <Row gap={50}>
        <In at={c(13, 0.6)} from="pop">
          <Btn label="Thích" />
        </In>
        <In at={c(13, 1)} from="pop">
          <Btn label="Chia sẻ" />
        </In>
        <In at={c(13, 1.4)} from="pop">
          <Btn label="Đăng ký" red />
        </In>
      </Row>
    </Stage>
  );
};

// ── 5 phút đầu: cảnh mở và số liệu làm lại cho nổi (góp ý 10/12) ──
// Số trên mẩu giấy đỏ, chữ số lăn như đồng hồ cơ; unit là mẩu chữ đi kèm.
const Num = ({
  text,
  at,
  unit,
  size = 84,
}: {
  readonly text: string;
  readonly at: number;
  readonly unit?: string;
  readonly size?: number;
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <In at={at - 0.15} from="pop">
      <div
        style={{
          ...paperSurface(collage.red),
          padding: `${size * 0.08}px ${size * 0.3}px`,
          rotate: "-3deg",
          filter: collage.shadow,
          display: "flex",
        }}
      >
        <Count text={text} at={at} size={size} />
      </div>
    </In>
    {unit ? (
      <In at={at + 0.5} from="left">
        <Tag size={36}>{unit}</Tag>
      </In>
    ) : null}
  </div>
);
const FLOOR_W = 5 * 104 + 4 * 22;

// B01-1 hook: ảnh quán cơm phóng vào, năm người rơi xuống đứng thành hàng, câu 2 thanh sàn đỏ quét vào dưới chân.
const B01_1 = () => {
  const c = useCue();
  const k = useTween();
  const floor = k(c(2, 0.1), c(2, 0.6), 0, 1, ease.out);
  return (
    <Stage gap={100}>
      <div
        style={{
          opacity: k(0, 0.15),
          transform: `scale(${k(0, 0.7, 1.3, 1, ease.out)}) rotate(${k(0, 0.7, -9, -3, ease.out)}deg)`,
        }}
      >
        <Photo src={soup} w={640} pos="30% 50%" tilt={0} />
      </div>
      <Col gap={0}>
        <Row gap={22}>
          {KINDS.map((kind, i) => {
            const a = 0.4 + i * 0.12;
            return (
              <div
                key={i}
                style={{
                  opacity: k(a, a + 0.08),
                  transform: `translateY(${k(a, a + 0.55, -760, 0, ease.pop)}px)`,
                }}
              >
                <PaperPerson
                  height={250}
                  color={COL[i % 3]}
                  kind={kind}
                  seed={i}
                  pose={i === 0 ? "wave" : "idle"}
                />
              </div>
            );
          })}
        </Row>
        <div style={{ transform: `translateX(${(1 - floor) * -2400}px)` }}>
          <FloorBar w={FLOOR_W} h={30} />
        </div>
        <div style={{ height: 90, display: "flex", alignItems: "center" }}>
          <Words text="Lương tối thiểu" at={c(2, 0.45)} size={48} />
        </div>
      </Col>
    </Stage>
  );
};

// B01-3: đồng xu rơi trúng từng người (tia bật khi chạm), số +390.000 lăn; câu 4 xu bay về túi, túi nảy, 1.950.000 lăn.
const B01_3 = () => {
  const c = useCue();
  const k = useTween();
  const fly = k(c(4, 0.2), c(4, 1), 0, 1, ease.inOut);
  return (
    <Stage gap={110}>
      <Col gap={0}>
        <Row gap={22}>
          {KINDS.map((kind, i) => {
            const at = c(3, 0.3 + i * 0.18);
            const land = at + 0.5;
            return (
              <Col key={i} gap={4}>
                <div style={{ display: "grid", placeItems: "center" }}>
                  <div style={{ gridArea: "1 / 1" }}>
                    <Burst at={land} s={150} />
                  </div>
                  <div
                    style={{
                      gridArea: "1 / 1",
                      opacity: k(at, at + 0.08) * (1 - fly),
                      transform: `translate(${fly * ((4 - i) * 126 + 360)}px, ${k(at, land, -520, 0, ease.in) - fly * 160}px) scale(${1 - 0.5 * fly})`,
                    }}
                  >
                    <Prop n="tien-xu" w={84} />
                  </div>
                </div>
                <PaperPerson
                  height={250}
                  color={COL[i % 3]}
                  kind={kind}
                  seed={i}
                  pose={i % 2 ? "cheer" : "idle"}
                  blend={i % 2 ? k(land, land + 0.6) - k(c(4), c(4, 0.6)) : 0}
                />
              </Col>
            );
          })}
        </Row>
        <FloorBar w={FLOOR_W} h={30} />
      </Col>
      <Col gap={36}>
        <Num text="+390.000" at={c(3, 1.6)} unit="đ / người / tháng" />
        <div style={{ display: "grid", placeItems: "center" }}>
          <div style={{ gridArea: "1 / 1" }}>
            <Burst at={c(4, 1)} s={330} />
          </div>
          <div
            style={{
              gridArea: "1 / 1",
              opacity: k(c(4, 0.6), c(4, 0.8)),
              transform: `scale(${k(c(4, 0.8), c(4, 1.25), 0.5, 1, ease.pop)})`,
            }}
          >
            <Prop n="tui-tien" w={200} />
          </div>
        </div>
        <Num text="1.950.000" at={c(4, 1.1)} unit="đ / tháng" />
      </Col>
    </Stage>
  );
};

// B01-9: đường cắt nét đứt bao người thứ năm, người đó rơi khỏi khung; câu 10 hai tấm giấy trượt vào chia đôi màn: trả lời ngắn | bằng chứng.
const B01_9 = () => {
  const c = useCue();
  const k = useTween();
  const cut = k(c(9, 0.5), c(9, 1.6));
  const fall = k(c(9, 2.2), c(9, 3.1), 0, 1, ease.in);
  const left = k(c(10), c(10, 0.7), 0, 1, ease.out);
  const right = k(c(10, 0.25), c(10, 0.95), 0, 1, ease.out);
  const panel = (bg: string, p: number, dir: number, body: ReactNode) => (
    <div
      style={{
        flex: 1,
        ...paperSurface(bg),
        filter: collage.shadow,
        transform: `translateX(${dir * (1 - p) * 110}%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
      }}
    >
      {body}
    </div>
  );
  return (
    <>
      <Stage dir="column" gap={40}>
        <Col gap={0}>
          <Row gap={22}>
            {KINDS.map((kind, i) =>
              i < 4 ? (
                <PaperPerson
                  key={i}
                  height={250}
                  color={COL[i % 3]}
                  kind={kind}
                  seed={i}
                />
              ) : (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    placeItems: "end center",
                    transform: `translate(${fall * 180}px, ${fall * 900}px) rotate(${fall * 40}deg)`,
                  }}
                >
                  <svg
                    width={150}
                    height={290}
                    viewBox="0 0 150 290"
                    style={{
                      gridArea: "1 / 1",
                      clipPath: `inset(0 ${(1 - cut) * 100}% 0 0)`,
                    }}
                  >
                    <rect
                      x={5}
                      y={5}
                      width={140}
                      height={280}
                      rx={16}
                      fill="none"
                      stroke={collage.ivory}
                      strokeWidth={5}
                      strokeDasharray="14 10"
                    />
                  </svg>
                  <div style={{ gridArea: "1 / 1", paddingBottom: 18 }}>
                    <PaperPerson
                      height={250}
                      color={COL[i % 3]}
                      kind={kind}
                      seed={i}
                      pose="sad"
                      blend={cut}
                    />
                  </div>
                </div>
              ),
            )}
          </Row>
          <FloorBar w={FLOOR_W} h={30} />
        </Col>
        <div style={{ height: 110, display: "flex", alignItems: "center" }}>
          <Words text="Chính họ mất việc?" at={c(9, 2.4)} size={76} />
        </div>
      </Stage>
      <AbsoluteFill style={{ display: "flex", flexDirection: "row" }}>
        {panel(
          collage.red,
          left,
          -1,
          <>
            <Prop n="dong-ho" w={220} />
            <Words text="Câu trả lời ngắn" at={c(10, 0.6)} size={68} />
          </>,
        )}
        {panel(
          collage.paper,
          right,
          1,
          <>
            <Prop n="xap-giay" w={260} />
            <Words
              text="Bằng chứng"
              at={c(11, 0.2)}
              size={68}
              color={collage.ink}
            />
          </>,
        )}
      </AbsoluteFill>
    </>
  );
};

// B03-8: máy quay lùi từ quán cơm ra cả khu phố giấy; dòng người tìm việc dày lên, cửa cuốn kéo xuống dần.
const B03_8 = () => {
  const c = useCue();
  const k = useTween();
  const z = k(c(8), c(8, 2.2), 3.4, 1, ease.inOut);
  const p = k(c(8, 1.6), c(9, 1.6));
  return (
    <Stage dir="column" gap={44}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 26,
          transform: `scale(${z})`,
        }}
      >
        {[0, 1, 2].map((r) => (
          <Row key={r} gap={26}>
            {Array.from({ length: 7 }, (_, i) => {
              const id = r * 7 + i;
              const th = ((id * 37) % 21) / 21;
              return (
                <ShopFace
                  key={i}
                  w={150}
                  roof={id === 10 ? collage.red : GOLD}
                  shutter={
                    id === 10 ? 0 : Math.max(0, Math.min(1, (p * 0.5 - th) * 6))
                  }
                />
              );
            })}
          </Row>
        ))}
      </div>
      <div style={{ opacity: k(c(8, 1.8), c(8, 2.4)) }}>
        <Crew
          n={12}
          h={130}
          gap={12}
          op={(i) => (i < 4 + Math.round(8 * p) ? 1 : 0)}
          kinds={[
            "nam",
            "nu",
            "tre-em",
            "nam",
            "nu",
            "nguoi-gia",
            "nam",
            "nu",
            "cong-nhan",
            "nam",
            "nu",
            "nam",
          ]}
        />
      </div>
    </Stage>
  );
};

// Nền đầu và cuối mỗi nhịp ("r" đỏ, "b" xanh) để Video.tsx chỉ xé giấy khi nền đổi.
const RED_SHOTS = new Set([
  "intro-money-pipes",
  "intro-control-ghost",
  "intro-newspaper-tear",
  "intro-clue-assembly",
]);
const EDGES: Record<string, readonly [string, string]> = {
  "B01-9": ["b", "r"],
  "B10-1": ["r", "b"],
  "B12-7": ["b", "r"],
  "B13-9": ["r", "b"],
  "B14-3": ["r", "b"],
};
export const bgEdges = (key: string, kind: string): readonly [string, string] =>
  EDGES[key] ??
  (RED_SHOTS.has(kind.replace(/^shot:/, "")) ? ["r", "r"] : ["b", "b"]);

// ── Hai bên sông Delaware (cảnh tượng trưng, sông vẽ theo nét phác của chủ kênh 10/12) ──
const Bank = ({
  name,
  children,
}: {
  readonly name: string;
  readonly children: ReactNode;
}) => (
  <Col gap={24}>
    <Tag size={46}>{name}</Tag>
    {children}
  </Col>
);
const Slot = ({ children }: { readonly children?: ReactNode }) => (
  <div style={{ minHeight: 84, display: "flex", alignItems: "center" }}>
    {children}
  </div>
);

// B04-1: đất tách đôi lộ dòng sông; câu 2 bờ New Jersey ngả đỏ, sàn lương dâng, thẻ "Tăng lương +19%"; câu 3 Pennsylvania "Giữ nguyên".
const B04_1 = () => {
  const c = useCue();
  const k = useTween();
  const nj = k(c(2, 0.5), c(2, 1.5));
  return (
    <RiverStage
      split={k(0.1, 1.3, 0, 1, ease.inOut)}
      label={k(1.2, 1.8)}
      nj={nj}
      left={
        <Bank name="Pennsylvania">
          <FastFood w={270} />
          <FloorBar w={300} h={24} />
          <Slot>
            <In at={c(3, 0.3)} from="pop">
              <Tag>Giữ nguyên</Tag>
            </In>
          </Slot>
        </Bank>
      }
      right={
        <Bank name="New Jersey">
          <FastFood w={270} />
          <FloorBar w={300} h={24 + 60 * nj} />
          <Slot>
            <In at={c(2, 1)} from="pop">
              <Tag color={collage.red}>Tăng lương +19%</Tag>
            </In>
          </Slot>
        </Bank>
      }
    />
  );
};

// B04-4: cùng hai bờ, cửa hàng lần lượt mọc lên hai bên, số 400+ lăn trên cùng.
const B04_4 = () => {
  const c = useCue();
  const shops = (side: number) => (
    <Row gap={22}>
      {[0, 1, 2].map((i) => (
        <In key={i} at={c(4, 0.3 + (i * 2 + side) * 0.45)} from="pop">
          <FastFood w={160} />
        </In>
      ))}
    </Row>
  );
  return (
    <RiverStage
      nj={1}
      label={1}
      top={<Num text="400+" at={c(4, 0.8)} unit="cửa hàng đồ ăn nhanh" />}
      left={
        <Bank name="Pennsylvania">
          {shops(0)}
          <Tag>Giữ nguyên</Tag>
        </Bank>
      }
      right={
        <Bank name="New Jersey">
          {shops(1)}
          <Tag color={collage.red}>Tăng lương +19%</Tag>
        </Bank>
      }
    />
  );
};

// B07-5: đất tách lộ sông; câu 6 mây trôi qua cả hai bờ (cùng thời tiết); câu 7 thẻ giá New Jersey lật $4,25 → $5,05; câu 8 Pennsylvania $4,25.
const B07_5 = () => {
  const c = useCue();
  const k = useTween();
  const flip = k(c(7, 2.4), c(7, 2.9));
  return (
    <RiverStage
      split={k(0, 1.1, 0, 1, ease.inOut)}
      label={k(0.9, 1.5)}
      nj={flip}
      top={
        <div
          style={{
            height: 150,
            transform: `translateX(${k(c(6), c(7), -1500, 1500, ease.inOut)}px)`,
          }}
        >
          <Cloud w={360} />
        </div>
      }
      left={
        <Bank name="Pennsylvania">
          <FastFood w={280} />
          <Slot>
            <In at={c(8, 0.2)} from="pop">
              <Tag size={56}>$4,25</Tag>
            </In>
          </Slot>
        </Bank>
      }
      right={
        <Bank name="New Jersey">
          <FastFood w={280} />
          <Slot>
            <In at={c(7, 0.6)} from="pop">
              <div
                style={{
                  transform: `rotateX(${(flip < 0.5 ? flip : 1 - flip) * 180}deg)`,
                }}
              >
                <Tag size={56} color={flip < 0.5 ? collage.ivory : collage.red}>
                  {flip < 0.5 ? "$4,25" : "$5,05"}
                </Tag>
              </div>
            </In>
          </Slot>
        </Bank>
      }
    />
  );
};

export const SCENES: Record<string, FC> = {
  "B01-1": B01_1,
  "B01-3": B01_3,
  "B01-5": () => (
    <Hold>
      <MoneyPipes
        data={{
          title: "",
          items: [
            { label: "Giá", weight: 0.6, icon: price },
            { label: "Lãi", weight: 0.6, icon: bank },
            { label: "Cho nghỉ", weight: 0.6, icon: lock },
          ],
        }}
      />
    </Hold>
  ),
  "B01-9": B01_9,
  "B03-1": B03_1,
  "B03-3": () => (
    <Hold>
      <CoinStacks
        data={{
          title: "",
          earn: 8,
          wages: [7, 9],
          earnLabel: "~5,5 triệu",
          wageLabel: "5,3 → 5,7 triệu",
        }}
      />
    </Hold>
  ),
  "B03-8": B03_8,
  "B03-10": B03_10,
  "B04-1": B04_1,
  "B04-4": B04_4,
  "B04-5": () => (
    <Hold>
      <ControlGhost
        data={{ title: "", control: PA, treated: NJ, diffLabel: "" }}
      />
    </Hold>
  ),
  "B04-8": B04_8,
  "B04-10": B04_10,
  "B05-1": () => (
    <Hold>
      <MoneyPipes data={{ title: "", items: even }} />
    </Hold>
  ),
  "B05-4": B05_4,
  "B05-7": B05_7,
  "B05-12": pipes(),
  "B06-1": B06_1,
  "B06-3": B06_3,
  "B06-7": pipes(),
  "B06-9": B06_9,
  "B07-1": B07_1,
  "B07-5": B07_5,
  "B07-9": B07_9,
  "B07-10": () => (
    <Hold>
      <ControlGhost
        data={{ title: "", control: PA, treated: NJ, diffLabel: "" }}
      />
    </Hold>
  ),
  "B08-1": () => (
    <Hold>
      <ControlGhost data={{ title: "", control: PA, treated: NJ }} />
    </Hold>
  ),
  "B08-9": B08_9,
  "B09-1": B09_1,
  "B09-6": B09_6,
  "B10-1": () => (
    <Insert
      shot={
        <ClueAssembly
          data={{
            title: "Thị trấn một xưởng may",
            photo: textile,
            caption: "Ảnh minh hoạ",
          }}
        />
      }
    >
      <B10_1 />
    </Insert>
  ),
  "B10-5": B10_5,
  "B10-9": B10_9,
  "B10-12": B10_12,
  "B10-15": B10_15,
  "B11-1": B11_1,
  "B11-3": () => (
    <Hold>
      <FloorBunching data={{ title: "" }} />
    </Hold>
  ),
  "B11-8": B11_8,
  "B12-1": pipes(0),
  "B12-3": B12_3,
  "B12-7": () => {
    const c = useCue();
    return (
      <Insert
        at={c(10)}
        shot={
          <NewspaperTear
            data={{
              photo: port,
              photoPosition: "40% 50%",
              section: "XUẤT KHẨU",
              headline: "Mất việc dồn vào\nhàng xuất khẩu",
            }}
          />
        }
      >
        <B12_7 />
      </Insert>
    );
  },
  "B12-12": B12_12,
  "B12-16": B12_16,
  "B13-1": pipes(2),
  "B13-3": B13_3,
  "B13-9": () => (
    <Insert
      shot={
        <ClueAssembly
          data={{
            title: "Việt Nam 2012–2020",
            photo: weaver,
            caption: "Ảnh minh hoạ",
          }}
        />
      }
    >
      <B13_9 />
    </Insert>
  ),
  "B14-1": pipes(3),
  "B14-3": () => (
    <Insert
      shot={
        <NewspaperTear
          data={{
            photo: port,
            photoPosition: "75% 50%",
            section: "ĐỨC · 2015",
            headline: "Lần đầu có lương\ntối thiểu toàn quốc",
          }}
        />
      }
    >
      <B14_3 />
    </Insert>
  ),
  "B14-7": B14_7,
  "B15-1": pipes(4),
  "B15-2": B15_2,
  "B15-6": () => (
    <Hold>
      <PaperFloor
        data={{ title: "", steps: ["Lương tối thiểu"], covered: 4, outside: 6 }}
      />
    </Hold>
  ),
  "B15-9": B15_9,
  "B16-1": B16_1,
  "B16-3": B16_3,
  "B16-7": B16_7,
  "B17-1": quan("nod"),
  "B17-2": pipes(),
  "B17-7": B17_7,
  "B17-11": B17_11,
  "B17-13": B17_13,
};
