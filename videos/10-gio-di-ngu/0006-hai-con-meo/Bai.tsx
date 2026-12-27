// B02–B17: mỗi câu hát một cảnh. Giờ đổi cảnh và mốc trong cảnh lấy từ loi.ts qua L(câu, tiếng); đoạn không lời lấy phách gần nhất.
import { AbsoluteFill, Img, interpolate } from "remotion";
import { ease } from "../../../shared/motion";
import { anhCanh, giuChan, hatDen, hatTam, kep, May, Meo, mieng, Nang, Nen, NenTron, phachGan, useGiay } from "./Canh";
import { BongMay, DauChan, Dieu, Ghe, GiotMoHoi, MatTroi, May1, VachPhan, VachTocDo } from "./Hinh";
import { LOI } from "./loi";
import { Ga, MeoGif, phachTai, usePhach } from "./Nhay";

const L = (cau: number, tieng = 0) => LOI[cau][3][tieng];
const chay = (t: number, tu: number, den: number, a: number, b: number) => interpolate(t, [tu, den], [a, b], kep);
const vut = (t: number, tu: number, den: number, a: number, b: number) => interpolate(t, [tu, den], [a, b], { ...kep, easing: ease.out });
const buoc = (t: number, nhanh = 3) => Math.floor(phachTai(t) * nhanh) % 6; // khung đi bộ, hai phách một vòng

// Chỗ ngồi trên bệ cửa, trùng B01.
const DEN = { ten: "den-hat", x: 265, y: 1324, size: 640 } as const;
const TAM = { ten: "tam-the-hat", x: 838, y: 1357, size: 560 } as const;
const KEM = "#f6ead9";
const TOI = "#2d2b2c";

const Phu = ({ nen, mo = 1 }: { readonly nen: string; readonly mo?: number }) => <AbsoluteFill style={{ background: nen, opacity: mo }} />;
const Nhat = ({ children }: { readonly children: React.ReactNode }) => <AbsoluteFill style={{ filter: "saturate(0.3) brightness(1.03)" }}>{children}</AbsoluteFill>;
const DatChan = ({ x, y, children }: { readonly x: number; readonly y: number; readonly children: React.ReactNode }) => (
  <AbsoluteFill style={{ display: "flex", alignItems: "flex-start" }}>
    <div style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -100%)` }}>{children}</div>
  </AbsoluteFill>
);

/* ---------- B02: đi chơi và nằm dài ---------- */
const DiChoi = () => (
  <>
    <Nen ten="dau-xom" />
    <Meo ten="tam-the-tu-the-1" i={0} x={520} y={1300} size={980} nhun={0.05} />
  </>
);
const NamDai = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="hien-nha" />
      <Meo ten="den-nam" i={mieng(t, "nam")} x={540} y={1345} size={1180} />
    </>
  );
};
const LeoCao = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="mai-nha" />
      <Ghe x={chay(t, L(4) - 0.1, L(5), 250, 640)} y={1090} />
      <Meo ten="tam-the-tu-the-1" i={1} x={640} y={1225} size={760} />
    </>
  );
};
const NgheKe = () => {
  const t = useGiay();
  const tay = Math.floor(usePhach() * 2) % 2;
  return (
    <>
      <Nen ten="hien-nha" />
      <Meo ten="tam-the-tu-the-1" i={2} x={800} y={1325} size={700} lat={tay === 1} nhun={0.04} />
      <Meo ten="den-nam" i={mieng(t, "nam")} x={390} y={1350} size={830} />
    </>
  );
};

/* ---------- B03: lười và vội ---------- */
const CheNhau = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Nang />
      <Meo {...DEN} i={hatDen(t)} />
      <Meo ten="tam-the-tu-the-2" i={5} x={800} y={1268} size={600} nhun={0.04} />
    </>
  );
};
const NgoiChutXiu = () => {
  const t = useGiay();
  const di = L(7, 4);
  return (
    <>
      <Nen ten="be-cua" />
      <Nang />
      <Meo {...DEN} i={hatDen(t)} />
      {t < L(7) ? <Meo ten="tam-the-di" i={0} x={838} y={1262} size={600} /> : t < di ? <Meo {...TAM} i={3} /> : <Meo ten="tam-the-di" i={buoc(t, 6)} x={chay(t, di, di + 0.9, 838, 1300)} y={1262} size={600} />}
    </>
  );
};
const DemNoi = () => {
  const t = useGiay();
  const noi = [["mai-nha", 1], ["do-ngang", 3], ["dau-xom", 5]] as const;
  return (
    <>
      <Nen ten="bo-song" />
      <AbsoluteFill style={{ display: "flex", flexDirection: "row", justifyContent: "center", gap: 30, paddingTop: 230 }}>
        {noi.map(([ten, i], k) => (
          <div key={ten} style={{ width: 270, height: 270, flexShrink: 0, borderRadius: 24, border: "10px solid #ffffff", boxShadow: "0 6px 14px rgba(0,0,0,.18)", overflow: "hidden", transform: `rotate(${(k - 1) * 5}deg) scale(${vut(t, L(8, i), L(8, i) + 0.12, 0, 1)})` }}>
            <Img src={anhCanh(ten)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 72%" }} />
          </div>
        ))}
      </AbsoluteFill>
      <Meo ten="tam-the-tu-the-1" i={3} x={540} y={1330} size={920} nhun={0.03} />
    </>
  );
};
const DemChieu = () => {
  const t = useGiay();
  const nhich = L(9, 5); // cài trước cho B09: nắng tới thì mèo đen nhích ra
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={chay(t, L(9), nhich, -120, -200)} />
      <VachPhan n={LOI[9][3].filter((x) => x <= t).length} />
      <Meo {...DEN} i={hatDen(t)} x={t < nhich ? 265 : 195} />
    </>
  );
};

/* ---------- B04: hơi tham ---------- */
const HoiTham = () => {
  const t = useGiay();
  return (
    <>
      <NenTron mau={TOI} />
      <May k={chay(t, L(10), L(11), 1, 1.12)} y={900}>
        <Meo ten="den-can" i={mieng(t, "nam")} x={540} y={1330} size={1130} nhun={0} />
      </May>
    </>
  );
};
const GiuChieu = () => {
  const t = useGiay();
  const [a, b] = [L(11, 1), L(11, 5)];
  return (
    <>
      <Nen ten="mai-nha" />
      <Phu nen="linear-gradient(#ffb84d, #ffe3a3)" mo={chay(t, a, b, 0.45, 0.1)} />
      <Meo ten="den-tu-the" i={3} x={540} y={1240} size={760} />
      <MatTroi x={540} y={chay(t, a, b, 420, 1010)} r={chay(t, a, b, 190, 62)} />
    </>
  );
};
const GiuXuan = () => {
  const t = useGiay();
  const om = L(12, 3);
  return (
    <>
      <Nen ten="bo-song" />
      <Phu nen="#a9d37c" mo={chay(t, L(12), om, 0.3, 0)} />
      <Meo ten="den-tu-the" i={t < om ? 3 : 4} x={540} y={1310} size={860} />
      {t < om && <MatTroi x={540} y={1070} r={70} />}
    </>
  );
};
const GiuChanEm = () => {
  const giat = Math.max(0, 1 - (usePhach() % 1) * 4);
  const t = useGiay();
  return (
    <>
      <Nen ten="bo-song" />
      <DatChan x={540 + (t < L(13, 7) + 0.3 ? giat * 12 : 0)} y={1320}>
        <Img src={giuChan} style={{ width: 970, display: "block" }} />
      </DatChan>
    </>
  );
};

/* ---------- B05: nhưng mà ---------- */
const NhungMa = () => (
  <>
    <NenTron mau="#fdfbfe" />
    <Meo ten="den-tu-the" i={5} x={540} y={1300} size={900} nhun={0} />
  </>
);
const NangDung = () => {
  const t = useGiay();
  const k = chay(t, L(15), L(15, 7), 0, 1);
  return (
    <>
      <Nen ten="bo-song" />
      <MatTroi x={690} y={480 + 420 * k} r={120} />
      <Phu nen="linear-gradient(#7a5a9e, #ff9e5e)" mo={0.5 * k} />
      <Meo ten="den-tu-the" i={0} x={330} y={1310} size={560} />
    </>
  );
};
const NangDieu = () => {
  const t = useGiay();
  const bay = vut(t, L(16, 5), L(16, 7) + 0.3, 0, 1); // diều nằm đất tới chữ "ai nâng diều"
  const dieuX = 330 + 40 * Math.sin(t * 2) * bay;
  return (
    <>
      <Nen ten="bo-song" />
      <Dieu x={dieuX} y={1010 - 600 * bay} xoay={-60 + 45 * bay + 6 * Math.sin(t * 3)} tayX={680} tayY={960} />
      <Meo ten="tam-the-nhay" i={bay > 0 ? 3 : 1} x={760} y={1310} size={680} />
    </>
  );
};
const HetThichDi = () => (
  <Nhat>
    <Nen ten="hien-nha" />
    <Meo ten="tam-the-tu-the-2" i={3} x={540} y={1345} size={820} nhun={0} />
  </Nhat>
);
const ThuongNhieu = () => {
  const t = useGiay();
  const mo = L(18, 5);
  return (
    <>
      <NenTron mau={KEM} />
      <Meo ten="den-can" i={t < mo ? mieng(t, "nam") : 4} x={540} y={1330} size={1130 * (t < mo ? 1 : 1.08)} nhun={0} />
    </>
  );
};

/* ---------- B06: chờ nắng, kiếm nắng ---------- */
const HaiKhung = () => {
  const t = useGiay();
  const nghi = t >= L(20, 4) - 0.1; // "hai đứa thảnh thơi"
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={90} />
      <Meo {...DEN} i={nghi ? 3 : hatDen(t)} />
      <AbsoluteFill style={{ height: 690, overflow: "hidden", borderBottom: "12px solid #ffffff" }}>
        <Nen ten="bo-song" doc={-500} ky={false} />
        <MatTroi x={nghi ? 760 : chay(t, L(19), L(20, 4), 420, 1000)} y={330} r={62} />
        {nghi ? <Meo ten="tam-the-tu-the-2" i={4} x={430} y={655} size={520} /> : <Meo ten="tam-the-di" i={buoc(t, 6)} x={chay(t, L(19), L(20, 4), 90, 720)} y={655} size={480} />}
      </AbsoluteFill>
    </>
  );
};
const ChiMong = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={263} />
      <Meo {...TAM} i={0} mo={vut(t, L(21, 4), L(21, 5), 0, 0.35)} nhun={0} />
      <Meo {...DEN} i={hatDen(t)} />
    </>
  );
};
const DuoiMay = () => {
  const t = useGiay();
  const [a, b] = [L(22), L(22, 7) + 0.4];
  return (
    <>
      <Nen ten="dau-xom" />
      <May1 x={chay(t, a, b, 560, 860)} y={420} k={1.2} />
      <Meo ten="tam-the-di" i={buoc(t, 6)} x={chay(t, a, b, 620, 860)} y={1310} size={640} />
      <Meo ten="den-tu-the" i={2} x={chay(t, a, b, 200, 330)} y={1315} size={700} nhun={0.06} />
    </>
  );
};

/* ---------- B07: nhạc chuyển ---------- */
const VoMay = () => {
  const t = useGiay();
  const p = usePhach();
  const may = (s: number) => chay(s, 73.7, 77.6, 180, 1000);
  const chao = p % 1;
  return (
    <>
      <Nen ten="be-cua" />
      <Nang />
      <May1 x={may(t)} y={880} k={0.8} />
      <BongMay x={may(t)} y={1262} />
      <Meo ten="tam-the-nhay" i={Math.floor(p * 6) % 6} x={820} y={735} size={420} nhun={0} />
      <Meo ten="den-tu-the" i={2} x={may(t - chao * 0.55) - 190} y={1270 - 110 * Math.sin(chao * Math.PI)} size={560} nhun={0} />
    </>
  );
};
const MaiNhaNhay = () => {
  const t = useGiay();
  const xoay = phachGan(79.4); // taiko cuộn: con vương miện xoay tít
  return (
    <>
      <Nen ten="mai-nha" />
      <May1 x={290} y={775} k={1.5} />
      <May1 x={775} y={790} k={1.3} />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 430, gap: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 30, height: 380 }}>
          <MeoGif ten="cap-doi" size={420} />
          <MeoGif ten="lac-lu" size={350} />
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 440 }}>
          <MeoGif ten="happy" size={400} />
          <div style={{ rotate: `${t < xoay ? 0 : (t - xoay) * 900}deg` }}>
            <MeoGif ten="vuong-mien" size={340} />
          </div>
          <Ga size={300} />
        </div>
      </AbsoluteFill>
    </>
  );
};

/* ---------- B08: ngoái đầu ---------- */
const DiHoai = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="bo-song" />
      <Meo ten="tam-the-di" i={buoc(t)} x={chay(t, L(23), L(24), 200, 880)} y={1310} size={820} />
    </>
  );
};
const QuaXom = () => {
  const t = useGiay();
  const san = t >= L(24, 4) - 0.05;
  return (
    <>
      <Nen ten={san ? "hien-nha" : "dau-xom"} />
      <Meo ten="tam-the-di" i={buoc(t)} x={san ? chay(t, L(24, 4), L(25), 180, 620) : chay(t, L(24), L(24, 4), 250, 800)} y={1330} size={820} />
    </>
  );
};
const DauCoBiet = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="bo-song" />
      <Meo ten="tam-the-can" i={mieng(t, "nu")} x={540} y={1335} size={1060} />
    </>
  );
};
const NgoaiDau = () => {
  const t = useGiay();
  const ngoai = [[2, 0.42], [4, 0.36], [6, 0.9]].some(([i, d]) => t >= L(26, i) && t < L(26, i) + d);
  return (
    <>
      <Nen ten="dau-xom" />
      <Meo ten="den-hat" i={0} x={130} y={1275} size={250} />
      {ngoai ? <Meo ten="tam-the-tu-the-2" i={0} x={chay(t, L(26), L(27), 520, 800)} y={1320} size={840} nhun={0} /> : <Meo ten="tam-the-di" i={buoc(t)} x={chay(t, L(26), L(27), 520, 800)} y={1320} size={840} />}
    </>
  );
};

/* ---------- B09: chỗ nhiều nắng ---------- */
const EmNgoi = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Nang />
      <Meo {...DEN} i={0} />
      <Meo {...TAM} i={hatTam(t)} />
    </>
  );
};
const AnhNhich = () => {
  const t = useGiay();
  const lan = [4, 5, 7].filter((i) => t >= L(28, i)).length;
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={lan * 75} />
      <Meo {...DEN} i={0} x={265 - lan * 45} />
      <Meo {...TAM} i={hatTam(t)} />
    </>
  );
};
const NamDauCungDuoc = () => {
  const t = useGiay();
  const m = mieng(t, "nu");
  return (
    <>
      <NenTron mau={KEM} />
      <Meo ten="den-can" i={m === 0 ? 0 : m === 1 ? 3 : 2} x={540} y={1330} size={1130} nhun={0} />
      <GiotMoHoi x={890} y={chay(t, L(29, 2), L(30), 560, 860)} />
    </>
  );
};
const ChuaChoEm = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Phu nen={`radial-gradient(circle at 850px 1080px, transparent 260px, ${TOI} 620px)`} mo={0.94} />
      <Nang dx={263} rong={1.15} />
      <Meo {...DEN} i={0} x={170} />
      <Meo {...TAM} i={hatTam(t)} />
    </>
  );
};

/* ---------- B10: thiệt ra (đoạn duy nhất không có trò cười) ---------- */
const ThietRa = () => {
  const t = useGiay();
  return (
    <>
      <NenTron mau="#fdfbfe" />
      <Meo ten="tam-the-hat" i={mieng(t, "nu")} x={540} y={1290} size={820} nhun={0} />
    </>
  );
};
const NhaVang = () => (
  <Nhat>
    <Nen ten="be-cua" />
    <Meo ten="den-tu-the" i={0} x={300} y={1290} size={600} nhun={0} />
  </Nhat>
);
const MoiConMotPhia = () => (
  <Nhat>
    <Nen ten="be-cua" />
    <Meo {...DEN} i={0} x={390} lat nhun={0} />
    <Meo {...TAM} i={0} x={690} lat nhun={0} />
  </Nhat>
);
const HienNang = () => {
  const t = useGiay();
  return (
    <>
      <Nhat>
        <Nen ten="hien-nha" />
        <Phu nen="linear-gradient(115deg, transparent 20%, #ffd95e 45% 70%, transparent 90%)" mo={chay(t, L(34), L(34, 7), 0.15, 0.6)} />
      </Nhat>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
        <div style={{ height: 775, display: "flex", alignItems: "flex-end", gap: 60, flexShrink: 0 }}>
          <MeoGif ten="cap-doi" size={400} />
          <MeoGif ten="lac-lu" size={330} />
        </div>
        <div style={{ height: 575, display: "flex", alignItems: "flex-end", gap: 10, flexShrink: 0 }}>
          <MeoGif ten="happy" size={400} />
          <MeoGif ten="vuong-mien" size={330} />
          <Ga size={280} />
        </div>
      </AbsoluteFill>
    </>
  );
};
const QuenChua = () => (
  <Nhat>
    <Nen ten="hien-nha" />
    <Phu nen="linear-gradient(115deg, transparent 10%, #ffd95e 30% 58%, transparent 74%)" mo={0.6} />
    <Meo ten="den-nam" i={3} x={400} y={1350} size={860} nhun={0} />
    <Meo ten="tam-the-di" i={0} x={900} y={1335} size={620} lat nhun={0} />
  </Nhat>
);

/* ---------- B11: đường đi về ---------- */
const DoNgang = () => {
  const t = useGiay();
  return (
    <May k={1.14} x={chay(t, L(36), L(37), 900, 180)} y={1200}>
      <AbsoluteFill style={{ transform: `translateY(${8 * Math.sin(t * 2.4)}px)` }}>
        <Nen ten="do-ngang" />
        <Meo ten="tam-the-hat" i={hatTam(t)} x={600} y={1245} size={620} />
      </AbsoluteFill>
    </May>
  );
};
const DocBenSong = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="bo-song" />
      <Ghe x={chay(t, L(37), L(38), 800, 420)} y={1130} />
      <Meo ten="tam-the-di" i={buoc(t)} x={chay(t, L(37), L(38), 180, 860)} y={1310} size={780} />
    </>
  );
};
const BaoNhieuDuong = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="duong-ve" />
      <DauChan den={chay(t, L(38), L(39), 0.04, 0.72)} />
    </>
  );
};
const DuongDiVe = () => {
  const t = useGiay();
  const k = interpolate(t, [L(39, 3), L(39, 7) + 0.2], [1, 2.3], { ...kep, easing: ease.inOut });
  return (
    <May k={k} x={560} y={1040}>
      <Nen ten="duong-ve" />
      <DauChan den={chay(t, L(39), L(39, 5), 0.72, 1)} />
      <AbsoluteFill style={{ background: "radial-gradient(circle 85px at 565px 905px, #ffe27a, transparent)", opacity: chay(t, L(39, 4), L(39, 7), 0, 0.85) }} />
    </May>
  );
};

/* ---------- B12: đấu nhạc ---------- */
const DauNhac = () => {
  const t = useGiay();
  const p = usePhach();
  const doi = t >= phachGan(122.4); // nửa sau tới lượt mèo đen, chỉ nhướng mày
  return (
    <>
      <Nen ten="dau-xom" />
      <AbsoluteFill style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "flex-end", height: 740, gap: 10 }}>
        <Ga size={220} />
        <MeoGif ten="happy" size={300} />
        <MeoGif ten="cap-doi" size={330} />
        <MeoGif ten="lac-lu" size={210} />
      </AbsoluteFill>
      <Meo ten="den-tu-the" i={doi ? 3 : 5} x={250} y={1330} size={690} nhun={0} />
      <Meo ten="tam-the-nhay" i={doi ? 1 : Math.floor(p * 6) % 6} x={830} y={1330} size={690} nhun={0} />
    </>
  );
};

/* ---------- B13: đối đáp ---------- */
const HaiCon = ({ phia, dung }: { readonly phia: "nam" | "nu"; readonly dung?: boolean }) => {
  const t = useGiay();
  return (
    <May k={1.16} x={phia === "nam" ? 60 : 1020} y={1250}>
      <Nen ten="be-cua" />
      <Nang />
      <Meo {...DEN} i={hatDen(t)} />
      <Meo {...TAM} i={dung ? 2 : hatTam(t)} nhun={dung ? 0 : 0.015} />
    </May>
  );
};
const HoiAnh = () => <HaiCon phia="nu" />;
const ThayEm = () => <HaiCon phia="nam" dung />;
const DenDap = () => {
  const t = useGiay();
  return (
    <>
      <NenTron mau={KEM} />
      <Meo ten="den-can" i={mieng(t, "nam")} x={540} y={1330} size={1130} nhun={0} />
    </>
  );
};
const TamKhoe = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="bo-song" />
      <Meo ten="tam-the-can" i={mieng(t, "nu")} x={540} y={1335} size={1060} />
    </>
  );
};
const HoaGio = () => {
  const t = useGiay();
  const bay = vut(t, L(46, 4), L(46, 7), 0, 1); // diều lên từ "có hoa", tới "có gió" đã ở trên cao
  return (
    <>
      <Nen ten="bo-song" />
      {t >= L(46, 2) && <May1 x={250} y={420} k={1.1} />}
      {bay > 0 && <Dieu x={840} y={1000 - 620 * bay} xoay={-14 + 6 * Math.sin(t * 4)} tayX={960} tayY={1200} />}
      <Meo ten="tam-the-tu-the-1" i={2} x={540} y={1310} size={820} nhun={0.05} />
    </>
  );
};
const MaDo = () => {
  const t = useGiay();
  const do_ = t >= L(47, 4) - 0.05;
  if (!do_) return <HaiCon phia="nam" />;
  return (
    <>
      <NenTron mau="#ffe3e0" />
      <VachTocDo y={900} mau="#e8590c" />
      <Meo ten="tam-the-can" i={3} x={540} y={1345} size={1060 * vut(t, L(47, 4), L(47, 4) + 0.12, 1.25, 1)} nhun={0} />
    </>
  );
};

/* ---------- B14: quấn ba vòng ---------- */
const MacCo = () => {
  const t = useGiay();
  return (
    <>
      <NenTron mau={KEM} />
      <Meo ten="tam-the-can" i={mieng(t, "nu") ? 3 : 5} x={540} y={1335} size={1060} nhun={0} />
    </>
  );
};
// Hai cái đuôi sau bệ cửa: tấm gỗ che chỗ đuôi mọc ra.
const HaiDuoi = ({ i, k = 1 }: { readonly i: number; readonly k?: number }) => (
  <>
    <NenTron mau={KEM} />
    <May k={k} x={480} y={1000}>
      <Meo ten="duoi" i={i} x={762} y={1300} size={1300} nhun={0} />
      <AbsoluteFill style={{ height: 110, transform: "translateY(1262px)", background: "#b98068", borderTop: "7px solid #1c1c1e", borderBottom: "7px solid #1c1c1e" }} />
    </May>
  </>
);
const DuoiAi = () => {
  const t = useGiay();
  return <HaiDuoi i={t < L(49, 2) ? 0 : t < L(49, 3) ? 1 : 2} />;
};
const DoThuaGio = () => (
  <>
    <Nen ten="bo-song" />
    <Meo ten="tam-the-tu-the-2" i={5} x={640} y={1320} size={860} />
  </>
);
const MatLi = () => (
  <>
    <NenTron mau={KEM} />
    <Meo ten="den-can" i={0} x={540} y={1330} size={1130} nhun={0} />
  </>
);
const BaVong = () => {
  const t = useGiay();
  const vong = [3, 4, 5].filter((i) => t >= L(51, i)).length; // quấn, tới, ba: một, hai, ba vòng; "vòng" thì siết
  const siet = t >= L(51, 6);
  return <HaiDuoi i={siet ? 5 : vong === 0 ? 1 : vong + 1} k={siet ? vut(t, L(51, 6), L(51, 6) + 0.15, 1.18, 1.1) : 1} />;
};

/* ---------- B15: mai mốt ---------- */
const DiXaNua = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="mai-nha" />
      <Meo ten="tam-the-di" i={buoc(t)} x={chay(t, L(52), L(53), 260, 760)} y={1235} size={700} />
    </>
  );
};
const DiCungEm = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="mai-nha" />
      <Meo ten="den-tu-the" i={2} x={chay(t, L(53), L(54), 120, 380)} y={1240} size={700} nhun={0.06} />
      <Meo ten="tam-the-tu-the-2" i={0} x={830} y={1235} size={660} nhun={0} />
    </>
  );
};
const NgoiYen = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={120} rong={1.2} />
      <Meo {...DEN} i={0} />
      <Meo {...TAM} i={hatTam(t)} />
    </>
  );
};
const NgamChieu = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Phu nen="linear-gradient(#ff9e5e, #ffd9a0)" mo={chay(t, L(55), L(56), 0.1, 0.42)} />
      <Meo ten="den-nam" i={mieng(t, "nam")} x={350} y={1285} size={680} />
      <Meo {...TAM} i={3} />
    </>
  );
};

/* ---------- B16: đổi chỗ (đúng khung B01) ---------- */
const HaiConLai = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={263} />
      <Meo {...DEN} i={hatDen(t)} />
      <Meo {...TAM} i={hatTam(t)} />
    </>
  );
};
const TamNgoiYen = () => (
  <May k={1.16} x={1020} y={1250}>
    <HaiConLai />
  </May>
);
const AnhDoiCho = () => {
  const t = useGiay();
  const di = L(59, 4);
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={263} />
      {t < di ? <Meo {...DEN} i={hatDen(t)} /> : <Meo ten="den-tu-the" i={1} x={chay(t, di, L(60) - 0.15, 250, -330)} y={1275 - 10 * Math.abs(Math.sin(phachTai(t) * 2 * Math.PI))} size={640} nhun={0} />}
      <Meo {...TAM} i={0} nhun={0} />
    </>
  );
};

/* ---------- B17: qua ngồi kế em ---------- */
const TinhDiDau = () => {
  const t = useGiay();
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={263} />
      <Meo {...TAM} i={mieng(t, "nu")} nhun={0} />
    </>
  );
};
const TaiCup = () => (
  <>
    <NenTron mau={KEM} />
    <Meo ten="tam-the-can" i={4} x={540} y={1335} size={1060} nhun={0} />
  </>
);
const NGOI = L(61, 5) + 0.55; // mèo đen ngồi xuống
const KeEm = () => {
  const t = useGiay();
  const ngoi = t >= NGOI;
  return (
    <>
      <Nen ten="be-cua" />
      <Nang dx={ngoi ? 190 : 263} rong={ngoi ? 1.5 : 1} />
      <Meo {...DEN} i={mieng(t, "nam")} x={ngoi ? 860 : vut(t, L(61) - 0.15, L(61), 1300, 1010)} lat nhun={0} />
      <Meo {...TAM} i={ngoi ? 3 : 0} x={ngoi ? 560 : 640} nhun={0} />
    </>
  );
};
const DUOI = phachGan(182);
const QuanLai = () => {
  const t = useGiay();
  const p = Math.floor(phachTai(t) - phachTai(DUOI) + 0.01);
  return <HaiDuoi i={Math.min(p, 5)} k={p >= 5 ? 1.08 : 1} />;
};
const KET = phachGan(185.3);
const Het = () => {
  const t = useGiay();
  const ga = interpolate(t, [KET, KET + 1.1, KET + 2.2, 189], [-160, 470, 470, 1250], kep);
  const dung = t > KET + 1.1 && t < KET + 2.2;
  return (
    <>
      <Nen ten="be-cua" />
      <Phu nen="linear-gradient(#ff9e5e, #ffd9a0)" mo={chay(t, KET, 189, 0.12, 0.5)} />
      <Nang dx={190} rong={1.5} mo={chay(t, KET, 189, 1, 0.25)} />
      <Meo {...DEN} i={dung ? 0 : 3} x={860} lat nhun={0} />
      <Meo {...TAM} i={dung ? 0 : 3} x={560} nhun={0} />
      <DatChan x={ga} y={1640}>
        <Ga size={250} />
      </DatChan>
    </>
  );
};

const c = (cau: number) => L(cau) - 0.1;
export const CANH: readonly (readonly [string, number, React.FC])[] = [
  ["B02 · đi chơi", c(2), DiChoi], ["B02 · nằm dài", c(3), NamDai], ["B02 · leo cao", c(4), LeoCao], ["B02 · nghe em kể", c(5), NgheKe],
  ["B03 · chê nhau", c(6), CheNhau], ["B03 · mới ngồi", c(7), NgoiChutXiu], ["B03 · em đếm nơi", c(8), DemNoi], ["B03 · tui đếm chiều", c(9), DemChieu],
  ["B04 · hơi tham", c(10), HoiTham], ["B04 · giữ chiều", c(11), GiuChieu], ["B04 · giữ xuân", c(12), GiuXuan], ["B04 · giữ chân em", c(13), GiuChanEm],
  ["B05 · nhưng mà", L(14) - 0.5, NhungMa], ["B05 · nắng đứng", c(15), NangDung], ["B05 · gió đứng", c(16), NangDieu], ["B05 · hết thích đi", c(17), HetThichDi], ["B05 · thương", c(18), ThuongNhieu],
  ["B06 · hai khung", c(19), HaiKhung], ["B06 · chỉ mong", c(21), ChiMong], ["B06 · đuổi mây", c(22), DuoiMay],
  ["B07 · vồ mây", phachGan(73.7), VoMay], ["B07 · mái nhà nhảy", phachGan(77.4), MaiNhaNhay],
  ["B08 · đi hoài", c(23), DiHoai], ["B08 · qua xóm", c(24), QuaXom], ["B08 · đâu có biết", c(25), DauCoBiet], ["B08 · ngoái đầu", c(26), NgoaiDau],
  ["B09 · em ngồi", c(27), EmNgoi], ["B09 · anh nhích", c(28), AnhNhich], ["B09 · đâu cũng được", c(29), NamDauCungDuoc], ["B09 · chừa cho em", c(30), ChuaChoEm],
  ["B10 · thiệt ra", c(31), ThietRa], ["B10 · nhà vắng", c(32), NhaVang], ["B10 · mỗi con một phía", c(33), MoiConMotPhia], ["B10 · hiên nắng", c(34), HienNang], ["B10 · quên chừa", c(35), QuenChua],
  ["B11 · đò ngang", c(36), DoNgang], ["B11 · dọc bến", c(37), DocBenSong], ["B11 · bao nhiêu đường", c(38), BaoNhieuDuong], ["B11 · đường đi về", c(39), DuongDiVe],
  ["B12 · đấu nhạc", phachGan(120.8), DauNhac],
  ["B13 · em hỏi", c(40), HoiAnh], ["B13 · theo bướm", c(41), DenDap], ["B13 · em khoe", c(42), TamKhoe], ["B13 · tắm nắng", c(43), DenDap], ["B13 · chân trời", c(44), HoiAnh], ["B13 · thấy em", c(45), ThayEm], ["B13 · mây hoa gió", c(46), HoaGio], ["B13 · má đỏ", c(47), MaDo],
  ["B14 · mắc cỡ", c(48), MacCo], ["B14 · đuôi ai", c(49), DuoiAi], ["B14 · đổ thừa gió", c(50), DoThuaGio], ["B14 · mặt lì", phachGan(149.5), MatLi], ["B14 · ba vòng", c(51), BaVong], ["B14 · vẫn lì", phachGan(154), MatLi],
  ["B15 · đi xa nữa", c(52), DiXaNua], ["B15 · đi cùng", c(53), DiCungEm], ["B15 · ngồi yên", c(54), NgoiYen], ["B15 · ngắm chiều", c(55), NgamChieu],
  ["B16 · hai con lại", c(56), HaiConLai], ["B16 · em ngồi yên", c(58), TamNgoiYen], ["B16 · anh đổi chỗ", c(59), AnhDoiCho],
  ["B17 · anh tính đi đâu", c(60), TinhDiDau], ["B17 · tai cụp", L(60, 4) + 0.4, TaiCup], ["B17 · qua kế em", L(61) - 0.2, KeEm], ["B17 · quấn lại", DUOI, QuanLai], ["B17 · hết", KET, Het],
];
