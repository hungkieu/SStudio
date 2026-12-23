// Video 0003 "do dự": nền rừng, mèo meme và ảnh bình luận. Mốc ở assets/loi-doc.cues.json, sửa tay theo khoảng nghỉ và so âm từng khúc (giọng CapCut nghỉ ngắn, tts-cues.mjs đoán lệch).
import type { ReactNode } from "react";
import { AbsoluteFill, Composition, Html5Audio, Img, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../../shared/font";
import { LuoiKiem } from "../../../shared/giavang/LuoiKiem";
import { SafeAreaGuide } from "../../../shared/giavang/SafeAreaGuide";
import { ease } from "../../../shared/motion";
import { collage } from "../../../shared/shots/intro/collage";
import data from "./assets/loi-doc.cues.json";
import nen from "./assets/nen-rung.jpg";
import { AnhBinhLuan, BinhLuan1, BinhLuan2, CauGoc } from "./BinhLuan";
import { Meo, type Tam } from "./Meo";

const FPS = 30;
const C = data.cues;

// Khoảng lặng chèn thêm SAU câu (chỉ số câu: giây). Chỉnh nhịp ở đây, hình và phụ đề tự chạy theo.
const LANG: Readonly<Record<number, number>> = { 0: 0.8, 1: 0.4, 2: 0.8 };
const them = (i: number) => Object.entries(LANG).reduce((t, [k, v]) => (Number(k) < i ? t + v : t), 0);
const at = (i: number) => (i === 0 ? 0 : C[i].start + them(i)); // giây trên video; câu 0 hiện ngay khung đầu
const DAI = data.duration + them(C.length) + 1.2; // giữ mèo cụp tai thêm một nhịp
const kh = (giay: number) => Math.round(giay * FPS);

// Mỗi clip = một file câu đã cắt sẵn (tach-cau.py), số trong tên file = chỉ số câu.
type Ctx = { keys(): string[]; (k: string): string | { default: string } };
const ctx = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("./assets/cau", false, /\.wav$/);
const CLIP = ctx
  .keys()
  .sort()
  .map((k) => {
    const m = ctx(k);
    return { i: Number(k.match(/\d+/)?.[0]), src: typeof m === "string" ? m : m.default };
  });

// Cảm xúc theo từng câu (20 câu trong loi.txt)
const TAM: readonly Tam[] = ["gian", "gian", "gian", "hoi", "them", "them", "hoi", "hoi", "soc", "hoi", "them", "them", "nhun", "nhun", "gian", "soc", "hoi", "hoi", "nhun", "nhun"];

const CO_MEO = 520;
// [câu bắt đầu, ảnh bình luận]: lúc nào cũng có một ảnh trên hình
const CANH: readonly (readonly [number, ReactNode])[] = [
  [0, <CauGoc key="a" />],
  [3, <BinhLuan1 key="b" />],
  [14, <BinhLuan2 key="c" />],
  [18, <CauGoc key="d" />],
];

const DoDu = ({ guide }: { readonly guide: boolean }) => {
  const giay = useCurrentFrame() / useVideoConfig().fps;
  const cau = C.filter((_, i) => giay >= at(i)).length - 1;
  const canh = CANH.filter(([i]) => giay >= at(i)).length - 1;
  const tuCanh = at(CANH[canh][0]);
  // Mốc cảm xúc = câu đầu của chuỗi câu cùng cảm xúc, để mèo không giật lại giữa chừng.
  let dau = cau;
  while (dau > 0 && TAM[dau - 1] === TAM[cau]) dau--;
  const p = canh === 0 ? 1 : interpolate(giay, [tuCanh, tuCanh + 0.4], [0, 1], { extrapolateRight: "clamp", easing: ease.out });
  return (
    <AbsoluteFill name="Video 0003" style={{ backgroundColor: collage.ink, fontFamily: FONT, textWrap: "balance" }}>
      <AbsoluteFill name="Nền rừng">
        <Img src={nen} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(3px) brightness(0.82)", scale: "1.02" }} />
      </AbsoluteFill>
      <AbsoluteFill name="Ảnh bình luận" style={{ padding: "165px 140px 0 80px" }}>
        <div style={{ zoom: 0.86, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -60}px) rotate(${(1 - p) * -3}deg)` }}>{CANH[canh][1]}</div>
      </AbsoluteFill>
      {/* Mèo ngồi sau khung phụ đề: khung che mép cắt dưới thân. Đáy khung ở 1505, trên vùng nút TikTok. */}
      <AbsoluteFill name="Mèo và phụ đề" style={{ padding: "0 140px 415px 80px", justifyContent: "flex-end", gap: 0 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: -30 }}>
          <Meo tam={TAM[cau]} tu={at(dau)} size={CO_MEO} />
        </div>
        <div style={{ height: 170, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", backgroundColor: collage.ink, color: "white", borderRadius: 24, padding: "0 28px", fontSize: 50, fontWeight: 700, lineHeight: 1.3, textAlign: "center" }}>{C[cau].text}</div>
      </AbsoluteFill>
      {CLIP.map(({ i, src }) => (
        <Sequence key={i} name={`Câu ${i + 1}: ${C[i].text}`} from={kh(at(i))} layout="none">
          <Html5Audio src={src} />
        </Sequence>
      ))}
      <SafeAreaGuide show={guide} />
    </AbsoluteFill>
  );
};

// Lưới kiểm: khung đầu, giữa các cảnh có ảnh bình luận, mỗi cảm xúc ít nhất một lần.
const KIEM = [0, at(1) - 0.2, at(2) + 0.4, at(5) + 1, at(8) + 1.5, at(13) + 1.4, at(15) + 1.5, DAI - 0.8];

export const VideoDoDu = () => (
  <>
    <Composition id="do-du-tiktok" component={DoDu} durationInFrames={Math.round(DAI * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ guide: false }} />
    <LuoiKiem id="do-du-luoi" C={DoDu} het={DAI} giay={KIEM} />
    <AnhBinhLuan />
  </>
);
