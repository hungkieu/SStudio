// Lời đề ở góc tranh: từng tiếng thấm ra theo giọng hát, cả khổ ở lại rồi tan như mực.
import { AbsoluteFill } from "remotion";
import "./font";
import { doan, useGiay } from "./gio";
import { LOI } from "./loi";

const CO = 58;
const MAU = { mực: "#23292B", ngà: "#F3E8D2" };

export const LoiDe: React.FC<{ co?: number; le?: string }> = ({
  co = CO,
  le = "76px 96px 64px",
}) => {
  const t = useGiay();
  return (
    <AbsoluteFill>
      {LOI.map(({ goc, mau, tan, dong }) => {
        const dau = dong[0][1][0];
        if (t < dau - 0.2 || t > tan + 0.1) return null;
        const di = doan(t, tan - 1, tan);
        const phai = goc.endsWith("phải");
        return (
          <AbsoluteFill
            key={dau}
            style={{
              padding: le,
              gap: 18,
              alignItems: phai ? "flex-end" : "flex-start",
              justifyContent: goc.startsWith("trên")
                ? "flex-start"
                : "flex-end",
              fontFamily: "Charm",
              fontWeight: 700,
              fontSize: co,
              lineHeight: 1.2,
              color: MAU[mau],
              // quầng nhẹ để chữ không chìm vào vệt trăng, vân sóng
              textShadow:
                mau === "ngà"
                  ? "0 0 6px rgba(14,24,44,.55), 0 0 18px rgba(14,24,44,.7)"
                  : "0 0 14px rgba(240,220,192,.75)",
              opacity: 1 - di,
              filter: di > 0 ? `blur(${di * 9}px)` : undefined,
            }}
          >
            {dong.map(([chu, moc], i) => (
              // Dòng so le như chữ đề trên tranh
              <div
                key={chu}
                style={{
                  display: "flex",
                  gap: 15,
                  [phai ? "paddingRight" : "paddingLeft"]: (i % 2) * 44,
                }}
              >
                {chu.split(" ").map((tieng, j) => {
                  const p = doan(t, moc[j] - 0.12, moc[j] + 0.5);
                  return (
                    <span
                      key={j}
                      style={{
                        opacity: p,
                        filter: p < 1 ? `blur(${(1 - p) * 7}px)` : undefined,
                        transform: `translateY(${(1 - p) * 10}px)`,
                      }}
                    >
                      {tieng}
                    </span>
                  );
                })}
              </div>
            ))}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
