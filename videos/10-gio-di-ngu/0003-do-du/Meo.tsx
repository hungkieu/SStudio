// Mèo meme ảnh thật: 5 cảm xúc, mỗi cảm xúc 6 khung sprite (assets/meo/<tam>-0..5.png, cắt bằng tach-sprite.py).
// Chạy 0 → 5 lúc đổi cảm xúc, rồi đi tới đi lui giữa hai khung `giu`.
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "../../../shared/motion";

export type Tam = "gian" | "hoi" | "them" | "soc" | "nhun";

type Ctx = (k: string) => string | { default: string };
const ctx = (require as unknown as { context: (d: string, sub: boolean, re: RegExp) => Ctx }).context("./assets/meo", false, /\.png$/);
const khung = (tam: Tam, i: number) => {
  const m = ctx(`./${tam}-${i}.png`);
  return typeof m === "string" ? m : m.default;
};

const sin = (t: number, hz: number) => Math.sin(t * hz * Math.PI * 2);

// giu: khoảng khung lặp sau khi lên đỉnh; nhip: khung sprite mỗi giây lúc lặp; dong: đung đưa thêm, gốc ở đáy.
const KIEU: Record<Tam, { readonly giu: readonly [number, number]; readonly nhip: number; readonly dong: (t: number) => string }> = {
  gian: { giu: [1, 5], nhip: 10, dong: (t) => `rotate(${sin(t, 0.5) * 1.5}deg)` },
  hoi: { giu: [3, 5], nhip: 5, dong: (t) => `rotate(${sin(t, 0.4) * 2}deg)` },
  them: { giu: [3, 4], nhip: 4, dong: (t) => `scale(1, ${1 + Math.abs(sin(t, 0.9)) * 0.04})` },
  soc: { giu: [4, 5], nhip: 6, dong: (t) => `translateX(${sin(t, 9) * 5}px) scale(1.03)` },
  nhun: { giu: [4, 5], nhip: 1.5, dong: (t) => `scale(1, ${1 + sin(t, 0.35) * 0.015})` },
};
const LEN = 11; // khung sprite mỗi giây lúc đi từ mặt thường tới đỉnh

const chon = (tam: Tam, t: number) => {
  const i = Math.floor(t * LEN);
  if (i <= 5) return i;
  const { giu, nhip } = KIEU[tam];
  const n = giu[1] - giu[0];
  const j = Math.floor((t - 6 / LEN) * nhip) % (2 * n);
  return giu[1] - (j <= n ? j : 2 * n - j);
};

export const Meo = ({ tam, tu, size }: { readonly tam: Tam; readonly tu: number; readonly size: number }) => {
  const { fps } = useVideoConfig();
  const t = Math.max(0, useCurrentFrame() / fps - tu);
  const dau = tu === 0; // khung 0 của video: đã lè lưỡi sẵn
  const bat = dau ? 1 : interpolate(t, [0, 0.35], [0.88, 1], { extrapolateRight: "clamp", easing: ease.pop });
  const i = chon(tam, dau ? t + 5 / LEN : t);
  return (
    // Lệch 1% để mặt mèo (không phải cả thân) nằm giữa cột; mép phải thân bị cắt thẳng nên cho mờ dần.
    <div style={{ width: size, height: size, flexShrink: 0, transformOrigin: "50% 100%", transform: `translateX(-1%) scale(${2 - bat}, ${bat})`, maskImage: "linear-gradient(to left, transparent, black 7%)" }}>
      <div style={{ display: "grid", width: size, height: size, transformOrigin: "50% 100%", transform: KIEU[tam].dong(t) }}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <Img key={k} src={khung(tam, k)} style={{ gridArea: "1 / 1", imageRendering: "pixelated", width: size, height: size, visibility: k === i ? "visible" : "hidden" }} />
        ))}
      </div>
    </div>
  );
};
