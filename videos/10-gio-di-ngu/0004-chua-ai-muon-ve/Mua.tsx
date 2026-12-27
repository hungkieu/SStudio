// Mưa bằng nét mực mảnh, hai lớp gần xa. Vị trí tính từ số khung nên render lại vẫn giống.
import { AbsoluteFill, random } from "remotion";
import { useGiay } from "./gio";

export const Mua: React.FC<{ dam: number }> = ({ dam }) => {
  const t = useGiay();
  return (
    <AbsoluteFill style={{ opacity: dam }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {Array.from({ length: 190 }, (_, i) => {
          const gan = i % 4 === 0;
          const dai = (gan ? 92 : 48) * (0.7 + random(`d${i}`) * 0.6);
          const toc = (gan ? 2300 : 1500) * (0.85 + random(`v${i}`) * 0.3);
          const y = ((random(`y${i}`) * 1400 + t * toc) % 1400) - 160;
          const vong = Math.floor((random(`y${i}`) * 1400 + t * toc) / 1400);
          const x = random(`x${i}-${vong}`) * 2050 - y * 0.12;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x - dai * 0.12}
              y2={y + dai}
              stroke={gan ? "#5C645F" : "#7C847E"}
              strokeWidth={gan ? 2.2 : 1.3}
              strokeLinecap="round"
              opacity={0.25 + random(`o${i}`) * 0.35}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
