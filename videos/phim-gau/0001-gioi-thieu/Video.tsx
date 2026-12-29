// Phim gấu 001, phần mở đầu (B01). Mọi mốc thời gian lấy từ assets/vo.json theo chữ đang đọc, không ghi giây.
// Nền, đồ vật ở VoLuongTong.tsx, nhân vật phụ ở VaiPhu.tsx. Đổi lời hoặc giọng: chạy shared/phim/ghep-giong.py, cảnh tự chạy theo.
import { createContext, useContext } from "react";
import { AbsoluteFill, Composition, Html5Audio, Img, Sequence, useCurrentFrame } from "remotion";
import impact from "../../../shared/assets/audio/sfx-impact.wav";
import whoosh from "../../../shared/assets/audio/sfx-whoosh.wav";
import { ease, useTween } from "../../../shared/motion";
import { FPS, May, PhuDe, rung } from "../../../shared/phim/canh";
import { Gau } from "../../../shared/phim/Gau";
import { anhMat, vongNoi } from "../../../shared/phim/mat";
import vo from "./assets/vo.json";
import giong from "./assets/vo/B01.m4a";
import { Ban, Bua, chuNen, Co, DeBua, HoLo, Kiem, LaBan, LoDan, MaiRua, NET, NenPho, NenRung, NenTong, NenTroi, NenTruyen, Sach, SaoDo, TienCanh, YeuThu } from "../../../shared/phim/VoLuongTong";
import * as VP from "../../../shared/phim/VaiPhu";

// ---------- Mốc thời gian ----------
const tron = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "");
// Giây mà cụm chữ bắt đầu được đọc trong câu i. Lời đổi làm mất cụm chữ thì báo lỗi ngay.
const M = (i: number, cum: string) => {
  const { words } = vo[i - 1];
  const can = tron(cum).split(" ");
  const k = words.findIndex((_, j) => can.every((c, n) => words[j + n] && tron(words[j + n].w) === c));
  if (k < 0) throw new Error(`Câu ${i} không có chữ "${cum}"`);
  return words[k].s;
};
const het = (i: number) => vo[i - 1].start + vo[i - 1].dur;
const DAI = Math.round((het(vo.length) + 0.8) * FPS); // giữ khung cuối 0,8 giây
const khung = (s: number) => Math.round(s * FPS);

// Trong cảnh bắt đầu ở giây `tu`: hien(t) chạy 0 → 1 từ giây t của phim, nay(t) như vậy nhưng nảy, sau(t) là đã tới giây t chưa, rungTu(t, px) là độ rung
const useNhip = (tu: number) => {
  const k = useTween();
  const f = useCurrentFrame();
  return {
    f,
    hien: (t: number, len = 0.3, e = ease.out) => k(t - tu, t - tu + len, 0, 1, e),
    nay: (t: number) => k(t - tu, t - tu + 0.35, 0, 1, ease.pop),
    sau: (t: number) => f >= khung(t) - khung(tu),
    rungTu: (t: number, px: number) => rung(f, khung(t) - khung(tu), px),
  };
};

// ---------- Mảnh dựng cảnh ----------
type Canh = React.FC<{ tu: number }>;
// Đặt nhân vật theo điểm giữa bàn chân. Mọi nhân vật vẽ quay trái, lat = quay phải. truc: xoay quanh điểm cao hơn bàn chân bấy nhiêu px
const Dat: React.FC<{ x: number; y: number; lat?: boolean; xoay?: number; truc?: number; children: React.ReactNode }> = ({ x, y, lat, xoay = 0, truc = 0, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${x}px, ${y - truc}px) rotate(${xoay}deg) translateY(${truc}px) scaleX(${lat ? -1 : 1}) translate(-50%, -96%)` }}>{children}</div>
);
// ---------- Diễn mặt ----------
// noi: miệng chạy theo từng chữ của giọng đọc, đầu gật theo. cuoi: cười hoặc la liên tục. mo: há miệng giữ nguyên. ngam: khép.
// Đo ở hai phim mẫu: lời kể thì miệng giữ yên, chỉ người đang nói mới chạy, khoảng 4 lần mỗi giây.
type Mieng = "noi" | "cuoi" | "mo" | "ngam";
type DienMat = string | [tu: number, mat: string, mieng?: Mieng][]; // danh sách: từ giây nào của phim thì mặt nào
const TuCanh = createContext(0); // giây bắt đầu của cảnh
const CHU = vo.flatMap((v) => v.words);
type Mat = { mat?: string; mo?: boolean; gat?: number };
function dien<P extends Mat>(Vai: React.FC<P>) {
  const Dien: React.FC<Omit<P, keyof Mat> & { mat?: DienMat; mieng?: Mieng; lech?: number }> = ({ mat, mieng = "ngam", lech = 0, ...g }) => {
    const f = useCurrentFrame() + khung(useContext(TuCanh));
    const t = f / FPS;
    const [, ten, m = mieng] = Array.isArray(mat) ? (mat.filter(([s]) => s <= t).pop() ?? mat[0]) : [0, mat];
    const dangDoc = CHU.some((c) => t >= c.s && t < c.e + 0.08);
    const v = vongNoi(f + lech, m === "cuoi" || (m === "noi" && dangDoc));
    return <Vai {...(g as unknown as P)} mat={ten} mo={m === "mo" || v.mo} gat={v.gat} />;
  };
  return Dien;
}
const HaNhan = dien<{ cao: number } & Mat & Pick<React.ComponentProps<typeof Gau>, "than" | "tay" | "gocTay" | "gocDau">>(({ mat, mo = false, ...g }) => <Gau bo="ha-nhan" mat={mat && anhMat(mat, mo)} {...g} />);
const DaiSuHuynh = dien(VP.DaiSuHuynh);
const NhiSuTy = dien(VP.NhiSuTy);
const TieuSuMuoi = dien(VP.TieuSuMuoi);
const NguyenAnh = dien(VP.NguyenAnh);
const PhanDien = dien(VP.PhanDien);
const ThienKieu = dien(VP.ThienKieu);
const Ve: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);
// Đồ vật trong <Ve>, phóng từ 0 tới co theo p
const Vat: React.FC<{ x: number; y: number; co?: number; p?: number; xoay?: number; children: React.ReactNode }> = ({ x, y, co = 1, p = 1, xoay = 0, children }) =>
  p > 0 ? <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${co * p})`}>{children}</g> : null;
// Bảng chữ, gốc ở giữa bảng
const Bang: React.FC<{ dong: string[]; mau?: string; co?: number }> = ({ dong, mau = "#fffdf6", co = 54 }) => {
  const rong = Math.max(...dong.map((d) => d.length)) * co * 0.68 + 60;
  const cao = dong.length * co * 1.25 + 36;
  return (
    <g>
      <rect x={-rong / 2} y={-cao / 2} width={rong} height={cao} rx={14} fill={mau} {...NET} />
      {dong.map((d, i) => (
        <text key={d} y={-cao / 2 + 18 + co * (1.25 * i + 0.97)} fontSize={co} {...chuNen} fill="#1b1b1b">
          {d}
        </text>
      ))}
    </g>
  );
};
// Cắt đôi cả lớp hình theo đường thẳng từ (x1, 0) tới (x2, 1080), hai nửa trượt ra theo p
const Cat: React.FC<{ x1: number; x2: number; p: number; xa?: number; children: React.ReactNode }> = ({ x1, x2, p, xa = 90, children }) => {
  if (p <= 0) return <AbsoluteFill>{children}</AbsoluteFill>;
  const nua = (cho: string, h: number) => (
    <AbsoluteFill key={h} style={{ transform: `translate(${h * xa * p}px, ${h * -xa * 0.5 * p}px) rotate(${h * 3 * p}deg)` }}>
      <AbsoluteFill style={{ clipPath: `polygon(${cho})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
  return (
    <>
      {nua(`-400px 0, ${x1}px 0, ${x2}px 1080px, -400px 1080px`, -1)}
      {nua(`${x1}px 0, 2320px 0, 2320px 1080px, ${x2}px 1080px`, 1)}
    </>
  );
};
// Vệt chém trắng, lóe 6 khung kể từ lúc chạm
const VetChem: React.FC<{ x1: number; x2: number; s: number }> = ({ x1, x2, s }) =>
  s >= 0 && s < 6 ? (
    <Ve>
      <rect width={1920} height={1080} fill="#fff" opacity={s < 2 ? 0.8 : 0} />
      <path d={`M${x1 + (x1 - x2) * 0.1} -100L${(x1 + x2) / 2 - 34 + s * 5} 540L${x2 - (x1 - x2) * 0.1} 1180L${(x1 + x2) / 2 + 34 - s * 5} 540z`} fill="#fff" stroke="#1b1b1b" strokeWidth={6} />
    </Ve>
  ) : null;
// Hào quang nhân vật chính: cột sáng và tia
const HaoQuang: React.FC<{ x: number; p: number; f: number }> = ({ x, p, f }) => (
  <g opacity={p} transform={`translate(${x} 620)`}>
    <path d="M-120 -720H120L210 330H-210z" fill="#ffd84d" opacity={0.55} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d="M-14 -250L0 -430L14 -250z" fill="#ffb703" transform={`rotate(${i * 30 + f * 0.6})`} />
    ))}
  </g>
);

// Soi một chi tiết: phóng cả cảnh, đưa điểm (x, y) vào giữa khung
const Soi: React.FC<{ x: number; y: number; co: number; children: React.ReactNode }> = ({ x, y, co, children }) => (
  <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${960 - x * co}px, ${500 - y * co}px) scale(${co})` }}>{children}</AbsoluteFill>
);
// Nội tâm: tối nền, chỉ mặt còn sáng như có đèn rọi vào (x, y)
const Toi: React.FC<{ x: number; y: number; r: number; p?: number }> = ({ x, y, r, p = 1 }) => (
  <AbsoluteFill style={{ opacity: p, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, transparent 50%, rgba(6, 8, 14, 0.9) 100%)` }} />
);
// Vệt tốc độ chạy ngang, đổi hai khung một lần
const VetToc: React.FC<{ f: number }> = ({ f }) => (
  <Ve>
    {[...Array(22)].map((_, i) => {
      const n = Math.floor(f / 2) * 7 + i;
      const y = (n * 97) % 1080;
      return Math.abs(y - 470) < 210 ? null : <path key={i} d={`M${((n * 53) % 1500) - 200} ${y}h${500 + ((n * 131) % 700)}`} stroke={i % 3 ? "#fff" : "#1b1b1b"} strokeWidth={6 + (i % 4) * 5} />;
    })}
  </Ve>
);

// ---------- Cảnh ----------
const Roi: Canh = ({ tu }) => {
  const { f, hien } = useNhip(tu);
  const p = hien(0, M(1, "Tu Chân Giới"), (n) => n * n); // rơi nhanh dần, khung đầu đã thấy người
  return (
    <May co={1.02 + f * 0.001}>
      <NenTong />
      <Dat x={900} y={960 - 620 * (1 - p)} xoay={-300 * (1 - p)} truc={330}>
        <HaNhan cao={860} than="giat-lui" mat="het-hoang-so" mieng="cuoi" />
      </Dat>
      <TienCanh kieu="la" />
    </May>
  );
};
// Chèn chi tiết: chỉ quay bàn chân lúc chạm đất
const ChamDat: Canh = ({ tu }) => {
  const { f, hien } = useNhip(tu);
  const bui = hien(tu, 0.6);
  return (
    <May y={rung(f, 0, 36)}>
      <Soi x={960} y={830} co={2.6}>
        <NenTong />
      </Soi>
      <Dat x={930} y={770}>
        <HaNhan cao={3000} than="dung-do" mat="het-hoang-so" />
      </Dat>
      <Ve>
        <path d="M930 790L700 830L610 810L420 880M930 790L1120 850L1230 820L1500 890M930 790L900 880L960 960" fill="none" {...NET} />
        {[-1, 1].map((h) => (
          <g key={h} opacity={1 - bui} fill="#cfc3a8" stroke="#8b8374" strokeWidth={5} transform={`translate(${930 + h * (330 + 330 * bui)} ${760 - 60 * bui}) scale(${0.7 + bui})`}>
            <path d="M-110 30C-150 -30 -80 -80 -40 -50C-20 -110 60 -100 60 -50C120 -60 140 10 100 30z" />
          </g>
        ))}
      </Ve>
    </May>
  );
};
const BaCuon: Canh = ({ tu }) => {
  const { f, nay } = useNhip(tu);
  const SACH = [
    { t: M(1, "ba bộ"), x: 330, xoay: -8, loc: "saturate(2.6)", ten: ["ĐẠI SƯ", "HUYNH", "VÔ ĐỊCH"] },
    { t: M(1, "bộ tiểu"), x: 1370, xoay: 5, loc: "hue-rotate(125deg) saturate(3)", ten: ["SƯ TỶ", "TRÙNG", "SINH"] },
    { t: M(1, "tiểu thuyết"), x: 1660, xoay: 10, loc: "hue-rotate(-100deg) saturate(2.4)", ten: ["NHẶT", "ĐƯỢC", "THÁI TỬ"] },
  ];
  return (
    <May x={12 - f * 0.7}>
      <NenTong />
      <Ve>
        {SACH.map((s) => (
          <Vat key={s.x} x={s.x} y={560} p={nay(s.t)} xoay={s.xoay}>
            <Sach dong={s.ten} loc={s.loc} />
          </Vat>
        ))}
      </Ve>
      <Dat x={900} y={960}>
        <HaNhan cao={860} than="dung-do" mat={[[0, "nhuong-may-hoi-lai"], [M(1, "tiểu thuyết"), "ha-hoc-tron-mat", "mo"]]} />
      </Dat>
      <TienCanh kieu="co" dx={-f * 0.7} />
    </May>
  );
};

const BonNguoi: Canh = ({ tu }) => {
  const { f, hien, nay } = useNhip(tu);
  const X = [300, 740, 1190, 1620];
  const T = [M(1, "nhân vật"), M(1, "vật chính"), M(1, "chính")];
  const SANG = [X[0], X[1], X[3]];
  return (
    <May x={20 - f * 0.6}>
      <NenTong />
      <Ve>
        {SANG.map((x, i) => (
          <HaoQuang key={x} x={x} p={hien(T[i], 0.12)} f={f} />
        ))}
      </Ve>
      <Dat x={X[0]} y={950} lat>
        <DaiSuHuynh cao={760} mat={[[0, "nam-khinh-khinh"], [T[0], "nam-cau-may-cuoi", "cuoi"]]} />
      </Dat>
      <Dat x={X[1]} y={950}>
        <NhiSuTy cao={760} mat={[[0, "luom-nghiem"], [T[1], "cuoi-khay-liec", "mo"]]} />
      </Dat>
      <Dat x={X[3]} y={950}>
        <TieuSuMuoi cao={760} mat={[[0, "tuoi-tan-mac-dinh"], [T[2], "mat-lap-lanh-sao", "cuoi"]]} />
      </Dat>
      <Dat x={X[2]} y={950}>
        <HaNhan cao={760} tay="xoe" mat={[[0, "liec-lanh-moi-mim"], [M(1, "đều mẹ nó"), "dien-tiet-mat-loang", "noi"]]} />
      </Dat>
      <Ve>
        <Vat x={1000} y={664} co={0.62}>
          <MaiRua />
        </Vat>
        {SANG.map((x, i) => (
          <Vat key={x} x={x} y={150} p={nay(T[i])} xoay={i % 2 ? 4 : -4}>
            <Bang dong={["NHÂN VẬT", "CHÍNH"]} mau="#ffd84d" co={44} />
          </Vat>
        ))}
      </Ve>
    </May>
  );
};

// Chèn mặt phản ứng: cả sư môn, trừ người này
const LiecNhin: Canh = () => {
  const f = useCurrentFrame();
  return (
    <May co={1.06 - f * 0.001}>
      <Soi x={1190} y={520} co={2}>
        <NenTong />
      </Soi>
      <Dat x={960} y={1749}>
        <HaNhan cao={1950} mat="liec-xuong-am-u" mieng="noi" />
      </Dat>
    </May>
  );
};

const LongRaMat: Canh = ({ tu }) => {
  const { f, hien, nay } = useNhip(tu);
  const t = M(2, "Long Ngạo Thiên");
  return (
    <May co={1.08 - f * 0.001}>
      <NenTroi />
      <Dat x={1230} y={1210}>
        <DaiSuHuynh cao={1240} bongMat={1 - hien(t, 0.15)} mat={[[0, "nam-cuoi-nhech-may-cau"], [M(2, "Ngạo Thiên"), "nam-nhuong-may-cuoi", "cuoi"]]} />
      </Dat>
      <Ve>
        <Vat x={440} y={270} p={nay(t)} xoay={-3}>
          <Bang dong={["ĐẠI SƯ HUYNH", "LONG NGẠO THIÊN"]} mau="#c9dcf2" />
        </Vat>
      </Ve>
      <TienCanh kieu="co" dx={-f * 0.7} />
    </May>
  );
};
// Chèn chi tiết: tay cầm đoạn kiếm, ánh thép chạy dọc lưỡi
const TayKiem: Canh = ({ tu }) => {
  const { f, hien } = useNhip(tu);
  const a = hien(M(2, "đoạn kiếm"), 0.35, ease.inOut);
  return (
    <May x={12 - f * 0.7}>
      <Soi x={900} y={610} co={2.4}>
        <NenTroi />
        <Dat x={1230} y={1210}>
          <DaiSuHuynh cao={1240} mat="nam-che-gieu" mieng="mo" />
        </Dat>
      </Soi>
      {a > 0 && a < 1 ? (
        <Ve>
          <path d="M0 -90L16 -16L90 0L16 16L0 90L-16 16L-90 0L-16 -16z" fill="#fff" {...NET} strokeWidth={4} transform={`translate(${931 - 151 * a} ${640 - 580 * a}) scale(${1.4 * Math.sin(a * Math.PI)})`} />
        </Ve>
      ) : null}
    </May>
  );
};
// Qua vai cực lớn: lưng Nguyên Anh choán nửa khung, Long Ngạo Thiên bé tí
const DoiDau: Canh = ({ tu }) => {
  const { f, nay } = useNhip(tu);
  return (
    <May x={12 - f * 0.9}>
      <NenTroi />
      <Dat x={560} y={930} lat>
        <DaiSuHuynh cao={620} mat="nam-cau-may" />
      </Dat>
      <Dat x={1420} y={1900}>
        <NguyenAnh cao={2000} dang="lung-khoanh" />
      </Dat>
      <Ve>
        <Vat x={500} y={300} p={nay(M(2, "Trúc Cơ"))}>
          <Bang dong={["TRÚC CƠ"]} mau="#c9dcf2" co={48} />
        </Vat>
        <Vat x={850} y={130} p={nay(tu + 0.1)}>
          <Bang dong={["NGUYÊN ANH"]} mau="#e8dcc0" co={64} />
        </Vat>
      </Ve>
    </May>
  );
};
// Lấy đà: cận mặt giấu mắt trong bóng, vệt tốc độ
const LaoToi: React.FC<{ nen: string }> = ({ nen }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: nen }}>
      <VetToc f={f} />
      <Dat x={900 + f * 5} y={1880} lat>
        <DaiSuHuynh cao={2000} bongMat={0.85} gio={28} mat="nam-gam-thet" mieng="mo" />
      </Dat>
    </AbsoluteFill>
  );
};

const ChemNguyenAnh: Canh = ({ tu }) => {
  const { f, hien, rungTu } = useNhip(tu);
  const t = M(2, "chém chết");
  const s = f - (khung(t) - khung(tu));
  return (
    <May x={rungTu(t, 30)}>
      <NenTroi />
      <Cat x1={1540} x2={1240} p={hien(t + 0.08, 0.5)} xa={110}>
        <Dat x={1400} y={1290}>
          <NguyenAnh cao={1350} mat={[[0, "nam-khinh-khinh", "mo"], [t, "nam-hoang-hon"]]} />
        </Dat>
      </Cat>
      <Dat x={580} y={980} lat>
        <DaiSuHuynh cao={680} dang="chem" mat={[[0, "nam-gam-thet", "mo"], [t + 0.5, "nam-khinh-khinh", "mo"]]} />
      </Dat>
      <Ve>
        <Vat x={400} y={250}>
          <Bang dong={["TRÚC CƠ"]} mau="#c9dcf2" co={48} />
        </Vat>
        <Vat x={800} y={120}>
          <Bang dong={["NGUYÊN ANH"]} mau="#e8dcc0" co={64} />
        </Vat>
      </Ve>
      <VetChem x1={1540} x2={1240} s={s} />
    </May>
  );
};

// Cánh hoa rơi chéo, vị trí tính từ số khung nên render lần nào cũng như nhau
const Hoa: React.FC<{ f: number }> = ({ f }) => (
  <Ve>
    {[...Array(14)].map((_, i) => {
      const y = ((i * 197 + f * (5 + (i % 3))) % 1200) - 60;
      return <ellipse key={i} rx={15} ry={8} fill="#f2a5c0" stroke="#c94f7c" strokeWidth={3} transform={`translate(${((i * 331) % 2000) - y * 0.25} ${y}) rotate(${i * 40 + f * 4})`} />;
    })}
  </Ve>
);
const SuTyRaMat: Canh = ({ tu }) => {
  const { f, hien, nay } = useNhip(tu);
  const vo_ = hien(M(3, "đoạn tình"), 0.35);
  return (
    <May co={1.06 - f * 0.0008}>
      <NenTroi />
      <Dat x={1290} y={1210}>
        <NhiSuTy cao={1240} mat={[[0, "rung-rung-nuoc-mat"], [M(3, "đoạn tình"), "nham-mat-gat"], [M(3, "ái"), "luom-nghiem"]]} />
      </Dat>
      <Hoa f={f} />
      <Ve>
        <Vat x={430} y={230} p={nay(M(3, "Nhị sư tỷ"))} xoay={-3}>
          <Bang dong={["NHỊ SƯ TỶ"]} mau="#f3cfdd" />
        </Vat>
        <g {...NET} fill="#e4576b" transform="translate(430 560)">
          <path d="M0 -70C-50 -160 -190 -130 -180 -10C-170 80 -70 130 0 190L-30 110L24 50L-24 -10z" transform={`translate(${-60 * vo_} ${20 * vo_}) rotate(${-14 * vo_})`} />
          <path d="M0 -70C50 -160 190 -130 180 -10C170 80 70 130 0 190L-30 110L24 50L-24 -10z" transform={`translate(${60 * vo_} ${20 * vo_}) rotate(${14 * vo_})`} />
        </g>
      </Ve>
      <TienCanh kieu="hoa" dx={-f * 0.7} />
    </May>
  );
};

// Nhìn từ sau đám đông: lưng và tay giơ ở tiền cảnh, sư tỷ nhỏ ở giữa
const SauDamDong: Canh = ({ tu }) => {
  const { f } = useNhip(tu);
  return (
    <May x={12 - f * 0.7}>
      <NenTroi />
      <Dat x={960} y={880}>
        <NhiSuTy cao={720} mat="luom-nghiem" />
      </Dat>
      <Hoa f={f} />
      {[[180, 180], [0, 620], [70, 1310], [-90, 1760]].map(([mau, x], i) => (
        <Dat key={x} x={x} y={1500 - Math.abs(Math.sin((f + i * 6) * 0.22)) * 40}>
          <ThienKieu cao={1150} mau={mau} dang="lung-gio" />
        </Dat>
      ))}
    </May>
  );
};
const MeMuoi: Canh = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#f7c9d8" }}>
      <VetToc f={f} />
      <Dat x={960} y={1830} xoay={Math.sin(f * 0.7) * 5}>
        <ThienKieu cao={1900} mat="nam-mat-tim" mieng="cuoi" />
      </Dat>
    </AbsoluteFill>
  );
};

const PhatCuong: Canh = ({ tu }) => {
  const { f, sau } = useNhip(tu);
  const dien = sau(M(3, "phát điên"));
  const NGUOI = [
    { x: 170, mau: 180 },
    { x: 520, mau: 0 },
    { x: 1400, mau: 70 },
    { x: 1750, mau: -90 },
  ];
  return (
    <May x={f * 0.6 - 15}>
      <NenTroi />
      <Dat x={960} y={900}>
        <NhiSuTy cao={760} mat={dien ? "toat-mo-hoi-dong-tu-nho" : "nghieng-may-nghi-ngo"} mieng={dien ? "mo" : "ngam"} />
      </Dat>
      <Hoa f={f} />
      {NGUOI.map(({ x, mau }, i) => {
        const nhay = Math.abs(Math.sin((f + i * 5) * (dien ? 0.42 : 0.2)));
        return (
          <Dat key={x} x={x} y={1040 - nhay * (dien ? 90 : 18)} lat={x < 960} xoay={dien ? Math.sin(f * 0.5 + i) * 7 : 0}>
            <ThienKieu cao={720} mau={mau} mat="nam-mat-tim" mieng="cuoi" lech={i * 3} />
          </Dat>
        );
      })}
    </May>
  );
};

const NhatThu: Canh = ({ tu }) => {
  const { f, nay, sau } = useNhip(tu);
  const be = sau(M(4, "về nuôi"));
  return (
    <May x={15 - f * 0.6}>
      <NenRung />
      <Dat x={1130} y={980}>
        <TieuSuMuoi cao={960} dang={be ? "om-vat" : "cui-nhat"} mat={be ? "cuoi-tit-mat" : [[0, "nghe-hoi-ngo", "mo"], [M(4, "tiện tay"), "mat-lap-lanh-sao", "mo"]]} mieng="cuoi" />
      </Dat>
      <Ve>
        {be ? null : (
          <Vat x={640} y={975}>
            <YeuThu />
          </Vat>
        )}
        <Vat x={590} y={210} p={nay(M(4, "sư muội"))} xoay={-3}>
          <Bang dong={["TIỂU SƯ MUỘI"]} mau="#d3e8c2" />
        </Vat>
      </Ve>
      <TienCanh kieu="la" dx={-f * 0.7} />
    </May>
  );
};

// Chèn chi tiết: tay với tới con thú; rồi cận mặt con thú ngay trước khi lộ thân phận
const CanThu: Canh = ({ tu }) => {
  const { f, hien } = useNhip(tu);
  const loTay = hien(tu + 0.1, 0.45);
  return (
    <May co={1 + f * 0.002}>
      <Soi x={640} y={800} co={2.3}>
        <NenRung />
      </Soi>
      <Ve>
        <Vat x={900} y={1150} co={3}>
          <YeuThu />
        </Vat>
        {tu < M(4, "vậy mà") ? (
          <g transform={`translate(${2000 - 620 * loTay} ${330 + 130 * loTay})`}>
            <foreignObject x={0} y={-144 * 2.6} width={702 * 2.6} height={844 * 2.6}>
              <Img src={VP.anhVai("tieu-su-muoi-chia-tay")} style={{ width: "100%", display: "block" }} />
            </foreignObject>
          </g>
        ) : null}
      </Ve>
    </May>
  );
};

const ThaiTu: Canh = ({ tu }) => {
  const { f, hien, nay, rungTu } = useNhip(tu);
  const t = M(4, "Thái tử");
  const p = hien(t, 0.3);
  return (
    <May x={rungTu(t, 16)} co={1.04 + f * 0.0006}>
      <NenRung />
      <Ve>
        <rect x={-100} y={-100} width={2120} height={1280} fill="#3a1d3f" opacity={0.6 * p} />
        <g opacity={p}>
          <Vat x={1060} y={1120} co={2.45 + 0.1 * p}>
            <g style={{ filter: "brightness(0)" }} opacity={0.9}>
              <YeuThu vuong />
            </g>
            <path d="M-60 -218l46 16l-38 10zM62 -218l-46 16l38 10z" fill="#ff4d3d" />
          </Vat>
        </g>
      </Ve>
      <Dat x={1400} y={1000}>
        <TieuSuMuoi cao={860} dang="chia-tay" mat="cuoi-tit-mat" mieng="cuoi" />
      </Dat>
      <Ve>
        <Vat x={700} y={1000} co={1.2}>
          <YeuThu vuong={p > 0} />
        </Vat>
        <Vat x={360} y={300} p={nay(t)} xoay={-4}>
          <Bang dong={["THÁI TỬ", "YÊU TỘC"]} mau="#f3c63f" co={64} />
        </Vat>
      </Ve>
    </May>
  );
};

const HaNhanRaMat: Canh = ({ tu }) => {
  const { f, nay } = useNhip(tu);
  return (
    <May co={1.05 - f * 0.0007}>
      <NenTong />
      <Dat x={960} y={985}>
        <HaNhan cao={1080} mieng="noi" mat={[[0, "tu-dac-mim-cuoi"], [M(5, "trên thông"), "cuoi-tuoi-lo-rang"], [M(5, "dưới tường"), "cuoi-ha-he-mat-xech"]]} />
      </Dat>
      <TienCanh kieu="co" dx={-f * 0.4} />
      <Ve>
        <Vat x={380} y={190} p={nay(M(5, "tam đệ tử"))} xoay={-3}>
          <Bang dong={["TAM ĐỆ TỬ", "HÀ NHÂN"]} />
        </Vat>
        <Vat x={380} y={560} p={nay(M(5, "thiên văn"))}>
          {SaoDo}
        </Vat>
        <Vat x={1540} y={560} p={nay(M(5, "địa lý"))}>
          <g {...NET}>
            {LaBan}
            <g transform={`rotate(${38 + Math.sin(f * 0.25) * 14})`}>
              <path d="M-16 0L0 -96L16 0z" fill="#d2483e" />
              <path d="M-16 0L0 96L16 0z" fill="#fff" />
            </g>
          </g>
        </Vat>
      </Ve>
    </May>
  );
};

const DO_NGHE = [
  { cum: "luyện đan", x: 330, y: 330, hinh: LoDan },
  { cum: "luyện khí", x: 330, y: 730, hinh: DeBua },
  { cum: "phù lục", x: 1590, y: 330, hinh: Bua },
  { cum: "y thuật", x: 1590, y: 730, hinh: HoLo },
];
const TinhThong: Canh = ({ tu }) => {
  const { f, nay } = useNhip(tu);
  return (
    <May co={1.02 + f * 0.0006}>
      <NenTong />
      <Dat x={960} y={985}>
        <HaNhan cao={1080} than="ngoi" mieng="noi" mat={[[0, "tu-dac-mim-cuoi"], [M(5, "phù lục"), "cuoi-ngoac-nham-mat"]]} />
      </Dat>
      <Ve>
        {DO_NGHE.map((d) => (
          <Vat key={d.cum} x={d.x} y={d.y} p={nay(M(5, d.cum))}>
            <circle r={176} fill="#fffdf6" {...NET} />
            <g transform="translate(0 -20)">
              {d.hinh}
            </g>
            <text y={156} fontSize={40} {...chuNen} stroke="#fffdf6" strokeWidth={10} paintOrder="stroke">
              {d.cum.toUpperCase()}
            </text>
          </Vat>
        ))}
      </Ve>
    </May>
  );
};

const XemBoi: Canh = ({ tu }) => {
  const { f, hien, nay } = useNhip(tu);
  const la = hien(tu + 0.2, 2.3, ease.inOut);
  return (
    <May x={15 - f * 0.4}>
      <NenPho />
      <Ve>
        <Vat x={440} y={930}>
          {Co}
        </Vat>
        {["XEM", "BÓI"].map((d, i) => (
          <text key={d} x={572} y={360 + i * 100} fontSize={78} {...chuNen} fill="#a52f2b">
            {d}
          </text>
        ))}
      </Ve>
      <Dat x={980} y={960}>
        <HaNhan cao={900} than="dung-do" mieng="noi" mat={[[0, "liec-ngai-ngung"], [M(6, "mười khối"), "cuoi-guong-gao"]]} />
      </Dat>
      <Ve>
        <Vat x={980} y={722}>
          {Ban}
        </Vat>
        <Vat x={830} y={700} co={0.62}>
          <MaiRua />
        </Vat>
        <Vat x={1560} y={470} p={nay(M(6, "mười khối"))} xoay={3}>
          <Bang dong={["10 LINH THẠCH", "1 QUẺ"]} mau="#ffe89a" co={52} />
        </Vat>
        <path d="M-40 0C-20 -34 30 -34 48 0C26 26 -18 26 -40 0zM-40 0H40" fill="#b98a4a" {...NET} strokeWidth={4} transform={`translate(${-80 + 2100 * la} ${905 - Math.abs(Math.sin(la * 9)) * 90}) rotate(${la * 900})`} />
      </Ve>
      {/* khách qua đường ở tiền cảnh, không ai dừng lại */}
      {[{ x: -350, v: 45 }, { x: 2150, v: -52 }].map(({ x, v }) => (
        <div key={x} style={{ position: "absolute", inset: 0, filter: "brightness(0.16) blur(5px)" }}>
          <Dat x={x + v * f} y={1960 - Math.abs(Math.sin(f * 0.25)) * 14} lat={v > 0}>
            <NguyenAnh cao={1500} />
          </Dat>
        </div>
      ))}
    </May>
  );
};

const QuaDuong: Canh = ({ tu }) => {
  const { f, nay } = useNhip(tu);
  return (
    <May x={f * 0.5 - 10}>
      <NenTong />
      <Dat x={1130} y={895}>
        <HaNhan cao={470} than="nhun-vai" mat="met-moi-quang-mat" mieng="noi" />
      </Dat>
      <Dat x={250} y={1180} lat>
        <DaiSuHuynh cao={1080} mat="nam-khinh-khinh" mieng="mo" />
      </Dat>
      <Dat x={690} y={1130}>
        <NhiSuTy cao={980} mat="nghieng-may-nghi-ngo" />
      </Dat>
      <Dat x={1650} y={1180}>
        <TieuSuMuoi cao={1080} mat="cuoi-nhe-rang" />
      </Dat>
      <Ve>
        <Vat x={1130} y={250} p={nay(M(7, "qua đường"))}>
          <Bang dong={["QUA ĐƯỜNG GIÁP"]} co={44} />
          <path d="M-22 52H22V104H52L0 158L-52 104H-22z" fill="#d2483e" {...NET} />
        </Vat>
      </Ve>
    </May>
  );
};

// Trang nguyên tác: mọi chuyện "trong truyện" diễn trên nền này
const Trang: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <NenTruyen />
    <Ve>
      <rect x={50} y={50} width={1820} height={980} fill="none" stroke="#6b5b3a" strokeWidth={6} />
      <rect x={70} y={70} width={1780} height={940} fill="none" stroke="#6b5b3a" strokeWidth={3} />
      <Vat x={960} y={92}>
        <Bang dong={["NGUYÊN TÁC"]} mau="#f7edd2" co={48} />
      </Vat>
    </Ve>
    {children}
  </>
);
const NenTrangToi = <rect x={72} y={72} width={1776} height={936} fill="#5a1f3a" opacity={0.28} />;
const CauKet: Canh = ({ tu }) => {
  const { f, hien } = useNhip(tu);
  const mo = hien(tu, 0.35);
  return (
    <AbsoluteFill style={{ background: "#241c12" }}>
      <AbsoluteFill style={{ transform: `rotate(${-6 * (1 - mo)}deg) scale(${0.6 + 0.4 * mo})`, overflow: "hidden" }}>
        <Trang />
        <Ve>{NenTrangToi}</Ve>
        <May x={f * 0.7 - 20}>
          <Dat x={1310} y={960}>
            <HaNhan cao={820} than="vai-chao" mat={[[0, "liec-do-chung"], [M(7, "hắn lại"), "cuoi-gian-tit-mat", "cuoi"]]} />
          </Dat>
          <Dat x={520} y={1960}>
            <PhanDien cao={1800} dang="lung-khoanh" />
          </Dat>
        </May>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const LoPhanDien: Canh = ({ tu }) => {
  const { f, hien, nay } = useNhip(tu);
  return (
    <May co={1 + f * 0.002}>
      <Trang />
      <Ve>{NenTrangToi}</Ve>
      <Dat x={1180} y={1800}>
        <PhanDien cao={1750} bongMat={1 - hien(tu + 0.15, 0.2)} mat="nam-mat-ac-quy-do" mieng="cuoi" gocDau={5} />
      </Dat>
      <Ve>
        <Vat x={440} y={420} p={nay(tu + 0.1)} xoay={-4}>
          <Bang dong={["ĐẠI", "PHẢN DIỆN"]} mau="#b9a6cc" co={64} />
        </Vat>
      </Ve>
    </May>
  );
};
const MuuHai: Canh = ({ tu }) => {
  const { hien } = useNhip(tu);
  // lệch cỡ trong một khung: đại sư huynh cận ở trước, Hà Nhân rón rén nhỏ ở sau
  return (
    <Trang>
      <Dat x={1500 - 330 * hien(tu, 1.4, ease.inOut)} y={940}>
        <HaNhan cao={700} than="ron-ren" mat="do-ma-gian-xao" />
      </Dat>
      <Dat x={560} y={1640}>
        <DaiSuHuynh cao={1650} dang="khoanh-tay" mat={[[0, "nam-liec-phai"], [M(7, "sư huynh"), "nam-noi-gan-cuoi-du", "mo"]]} />
      </Dat>
    </Trang>
  );
};
// Qua vai Hà Nhân: đại sư huynh cầm kiếm đứng đối diện, mắt chìm trong bóng
const TruocKiem: Canh = ({ tu }) => {
  const { f } = useNhip(tu);
  return (
    <May x={15 - f * 0.9}>
      <Trang />
      <Dat x={560} y={960} lat>
        <DaiSuHuynh cao={880} bongMat={0.9} mat="nam-cuoi-nhech-may-cau" mieng="mo" />
      </Dat>
      <Dat x={1430} y={2082}>
        <HaNhan cao={2350} than="quay-lung" mat="het-hoang-so" />
      </Dat>
    </May>
  );
};
const BiChem: Canh = ({ tu }) => {
  const { f, hien, rungTu } = useNhip(tu);
  const t = M(8, "chém chết");
  const X = { x1: 1520, x2: 1090 };
  return (
    <AbsoluteFill style={{ background: "#241c12" }}>
      <May x={rungTu(t, 34)}>
        <Cat {...X} p={hien(t + 0.08, 0.6)} xa={130}>
          <Trang>
            <Dat x={650} y={980} lat>
              <DaiSuHuynh cao={900} dang="chem" mat="nam-gam-thet" mieng="mo" />
            </Dat>
            <Dat x={1330} y={975}>
              <HaNhan cao={900} than="giat-lui" mat="het-hoang-so" mieng="mo" />
            </Dat>
          </Trang>
        </Cat>
        <VetChem {...X} s={f - (khung(t) - khung(tu))} />
      </May>
    </AbsoluteFill>
  );
};

const Choang: Canh = ({ tu }) => {
  const f = useCurrentFrame();
  return (
    <May x={rung(f, 0, 14)} co={1.08 - f * 0.001}>
      <May co={1.9} tam={[960, 500]}>
        <NenTong />
      </May>
      <Dat x={1010} y={1749}>
        <HaNhan cao={1950} mat={[[0, "tron-mat-quang-tham"], [tu + 0.45, "tron-mat-ha-mieng-lech", "mo"]]} />
      </Dat>
    </May>
  );
};

const NghiLai: Canh = ({ tu }) => {
  const { f, hien, nay } = useNhip(tu);
  const t = M(9, "một kiếm");
  return (
    <May co={1.03 - f * 0.0004}>
      <NenTong />
      <Dat x={1330} y={1180}>
        <HaNhan cao={1240} tay="xoe" mieng="noi" mat={[[0, "dien-tiet-mat-loang"], [M(9, "không chịu"), "tron-mat-quang-tham"]]} />
      </Dat>
      <Ve>
        <Vat x={1020} y={720}>
          <MaiRua />
        </Vat>
      </Ve>
      <Toi x={1230} y={570} r={620} p={hien(tu, 0.1)} />
      <Ve>
        <circle cx={900} cy={420} r={22} fill="#fffdf6" {...NET} />
        <circle cx={850} cy={390} r={34} fill="#fffdf6" {...NET} />
      </Ve>
      {/* bong bóng nghĩ: cường giả Nguyên Anh lại bị chém đôi */}
      <div style={{ position: "absolute", left: 110, top: 60, width: 700, height: 620, borderRadius: "50%", overflow: "hidden", border: "7px solid #1b1b1b", background: "#fffdf6", transform: `scale(${nay(M(9, "Nguyên Anh"))})` }}>
        <Cat x1={440} x2={150} p={hien(t, 0.4)} xa={50}>
          <Dat x={370} y={690}>
            <NguyenAnh cao={680} mat={[[0, "nam-khinh-khinh", "mo"], [t, "nam-hoang-hon"]]} />
          </Dat>
        </Cat>
      </div>
    </May>
  );
};

const DoKiem: Canh = ({ tu }) => {
  const { hien, rungTu } = useNhip(tu);
  const t = M(9, "đỡ");
  return (
    <May x={rungTu(t, 14)} co={1.02}>
      <NenTong />
      <Dat x={1330} y={1180}>
        <HaNhan cao={1240} tay="xoe" mieng="noi" mat={[[0, "quat-lech-may"], [het(9), "het-hoang-so", "mo"]]} />
      </Dat>
      <Ve>
        <Vat x={980} y={690} co={1.5}>
          <MaiRua nut={hien(t + 0.05, 0.3)} />
        </Vat>
      </Ve>
      <Toi x={1170} y={600} r={690} />
      <Ve>
        <Vat x={-330 + 260 * hien(M(9, "mai rùa"), t - M(9, "mai rùa"), ease.in)} y={-250 + 260 * hien(M(9, "mai rùa"), t - M(9, "mai rùa"), ease.in)} co={3.1} xoay={35}>
          {Kiem}
        </Vat>
      </Ve>
    </May>
  );
};

const CANH: { ten: string; tu: number; Hinh: Canh }[] = [
  { ten: "Rơi xuống", tu: 0, Hinh: Roi },
  { ten: "Chân chạm đất", tu: M(1, "Tu Chân Giới"), Hinh: ChamDat },
  { ten: "Ba bộ tiểu thuyết", tu: M(1, "ba bộ"), Hinh: BaCuon },
  { ten: "Bốn đệ tử", tu: M(1, "toàn bộ"), Hinh: BonNguoi },
  { ten: "Trừ hắn ra", tu: M(1, "ngoại trừ"), Hinh: LiecNhin },
  { ten: "Ba nhân vật chính", tu: M(1, "đều mẹ nó"), Hinh: BonNguoi },
  { ten: "Long Ngạo Thiên", tu: vo[1].start, Hinh: LongRaMat },
  { ten: "Tay cầm đoạn kiếm", tu: M(2, "tay cầm"), Hinh: TayKiem },
  { ten: "Đối đầu Nguyên Anh", tu: M(2, "lấy tu vi"), Hinh: DoiDau },
  { ten: "Lao tới", tu: M(2, "một kiếm"), Hinh: () => <LaoToi nen="#7f97a8" /> },
  { ten: "Chém Nguyên Anh", tu: M(2, "chém chết"), Hinh: ChemNguyenAnh },
  { ten: "Nhị sư tỷ", tu: vo[2].start, Hinh: SuTyRaMat },
  { ten: "Sau lưng đám đông", tu: M(3, "khiến"), Hinh: SauDamDong },
  { ten: "Phát điên", tu: M(3, "vì nàng"), Hinh: PhatCuong },
  { ten: "Phát dại", tu: M(3, "phát dại"), Hinh: MeMuoi },
  { ten: "Tiểu sư muội", tu: vo[3].start, Hinh: NhatThu },
  { ten: "Cận yêu thú", tu: M(4, "nhặt"), Hinh: CanThu },
  { ten: "Ôm về nuôi", tu: M(4, "về nuôi"), Hinh: NhatThu },
  { ten: "Mặt yêu thú", tu: M(4, "vậy mà"), Hinh: CanThu },
  { ten: "Thái tử Yêu tộc", tu: M(4, "Thái tử"), Hinh: ThaiTu },
  { ten: "Hà Nhân", tu: vo[4].start, Hinh: HaNhanRaMat },
  { ten: "Tinh thông đủ nghề", tu: M(5, "tinh thông"), Hinh: TinhThong },
  { ten: "Sạp xem bói", tu: vo[5].start, Hinh: XemBoi },
  { ten: "Qua đường Giáp", tu: vo[6].start, Hinh: QuaDuong },
  { ten: "Cấu kết, qua vai phản diện", tu: M(7, "nào ngờ"), Hinh: CauKet },
  { ten: "Lộ mặt phản diện", tu: M(7, "đại phản diện"), Hinh: LoPhanDien },
  { ten: "Mưu hại sư huynh", tu: M(7, "mưu hại"), Hinh: MuuHai },
  { ten: "Đối mặt đại sư huynh", tu: vo[7].start, Hinh: TruocKiem },
  { ten: "Lao tới lần hai", tu: M(8, "một kiếm"), Hinh: () => <LaoToi nen="#b08a5a" /> },
  { ten: "Trang truyện rách đôi", tu: M(8, "chém chết"), Hinh: BiChem },
  { ten: "Im: choáng", tu: het(8) + 0.35, Hinh: Choang },
  { ten: "Nghĩ lại", tu: vo[8].start, Hinh: NghiLai },
  { ten: "Lấy mai rùa đỡ", tu: M(9, "lão tử"), Hinh: DoKiem },
];
const TIENG: { t: number; am: string; to: number }[] = [
  { t: 0.1, am: whoosh, to: 0.4 },
  { t: M(1, "Tu Chân Giới"), am: impact, to: 0.45 },
  { t: M(1, "nhân vật chính"), am: impact, to: 0.3 },
  { t: M(2, "chém chết") - 0.15, am: whoosh, to: 0.5 },
  { t: M(2, "chém chết"), am: impact, to: 0.45 },
  { t: M(4, "Thái tử"), am: impact, to: 0.35 },
  { t: M(7, "nào ngờ") - 0.1, am: whoosh, to: 0.35 },
  { t: M(8, "chém chết") - 0.15, am: whoosh, to: 0.5 },
  { t: M(8, "chém chết"), am: impact, to: 0.5 },
  { t: M(9, "đỡ"), am: impact, to: 0.35 },
];

const DONG = vo.flatMap((v) => v.dong);
const ChuChay: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return <PhuDe chu={DONG.find((d) => t >= d.s && t < d.e)?.chu} />;
};

const MoDau: React.FC = () => (
  <AbsoluteFill style={{ background: "#111", overflow: "hidden" }}>
    {CANH.map(({ ten, tu, Hinh }, i) => (
      <Sequence key={ten} name={`${i + 1} ${ten}`} from={khung(tu)} durationInFrames={(i + 1 < CANH.length ? khung(CANH[i + 1].tu) : DAI) - khung(tu)} premountFor={FPS}>
        <TuCanh.Provider value={tu}>
          <Hinh tu={tu} />
        </TuCanh.Provider>
      </Sequence>
    ))}
    <Sequence name="Phụ đề">
      <ChuChay />
    </Sequence>
    <Html5Audio src={giong} />
    {TIENG.map(({ t, am, to }) => (
      <Sequence key={`${t}`} name="tiếng động" from={khung(t)} layout="none">
        <Html5Audio src={am} volume={to} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const VideoGioiThieu: React.FC = () => <Composition id="gioi-thieu-youtube" component={MoDau} durationInFrames={DAI} fps={FPS} width={1920} height={1080} />;
