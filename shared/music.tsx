// Nhạc nền "Moving On" (shared/assets/catalog.json): lặp đoạn 12–137 s, mỗi lần lặp chồng 2 s mờ vào/ra.
// level(f) = âm lượng theo khung của cả video (mặc định 0,11 ≈ thấp hơn giọng 22 dB); tăng lúc intro, lúc nghỉ không lời.
// ponytail: 0001, 0005 và beatVideo còn bản chép riêng, video sau dùng bản này.
import { Html5Audio, Sequence, useVideoConfig } from "remotion";
import nhac from "./assets/audio/nhac-nen-moving-on-wayne-jones.mp3";

export const Music = ({
  total,
  level = () => 0.11,
}: {
  readonly total: number;
  readonly level?: (f: number) => number;
}) => {
  const { fps } = useVideoConfig();
  const M = { from: 12 * fps, len: 125 * fps, step: 123 * fps, fade: 2 * fps };
  return (
    <>
      {Array.from({ length: Math.ceil(total / M.step) }, (_, k) => (
        <Sequence
          key={k}
          from={k * M.step}
          durationInFrames={M.len}
          name={`Nhạc ${k + 1}`}
        >
          <Html5Audio
            src={nhac}
            trimBefore={M.from}
            volume={(f) =>
              level(k * M.step + f) *
              Math.max(
                0,
                Math.min(
                  1,
                  f / M.fade,
                  (M.len - f) / M.fade,
                  (total - k * M.step - f) / M.fade,
                ),
              )
            }
          />
        </Sequence>
      ))}
    </>
  );
};
