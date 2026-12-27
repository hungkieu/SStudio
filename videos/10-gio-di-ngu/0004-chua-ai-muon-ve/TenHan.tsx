// Tên Hán đề dọc ở khoảng trống bên trái con thuyền cuối bài: đọc từ trên xuống, cột phải trước. Mỗi phách thấm ra một chữ.
import { AbsoluteFill } from "remotion";
import "./font";
import { doan, phach, useGiay } from "./gio";

const COT = ["那夜，", "谁也不愿归"];
const VAO = 177.1; // giây chữ đầu, sau khi thuyền trống đã rõ
const NHIP = 0.44;

export const TenHan: React.FC = () => {
  const t = useGiay();
  if (t < VAO - 0.3) return null;
  return (
    <AbsoluteFill
      style={{
        flexDirection: "row-reverse",
        justifyContent: "flex-end",
        alignItems: "flex-start",
        gap: 44,
        padding: "170px 0 0 500px",
        fontFamily: '"Ma Shan Zheng"',
        fontSize: 118,
        lineHeight: 1,
        color: "#23292B",
        textShadow: "0 0 16px rgba(240,220,192,.75)",
      }}
    >
      {COT.map((cot, i) => (
        // Cột sau thấp hơn cột trước, như chữ đề trên tranh
        <div
          key={cot}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            paddingTop: i * 96,
          }}
        >
          {[...cot].map((chu, j) => {
            const moc = phach(VAO + ((i ? COT[0].length : 0) + j) * NHIP);
            const p = doan(t, moc - 0.12, moc + 0.8);
            return (
              <div
                key={chu}
                style={{
                  writingMode: "vertical-rl",
                  opacity: p,
                  filter: p < 1 ? `blur(${(1 - p) * 12}px)` : undefined,
                }}
              >
                {chu}
              </div>
            );
          })}
        </div>
      ))}
    </AbsoluteFill>
  );
};
