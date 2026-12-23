// Lưới kiểm bố cục: nhiều mốc của một video dọc trong MỘT ảnh, có lớp vùng UI (guide). Đỡ render và đọc từng still.
// Dùng trong Compositions: <LuoiKiem id="v0027-luoi" C={Video} het={LENGTH} giay={[0.8, 12, …]} />  (tối đa 8 mốc, 4 cột)
// Xem: npx remotion still v0027-luoi <ra>.jpg
import type React from "react";
import { AbsoluteFill, Composition, Freeze, Sequence } from "remotion";

const [COT, RONG, CAO] = [4, 360, 640];
const s = RONG / 1080;

export const LuoiKiem = ({ id, C, het, giay, fps = 30 }: { readonly id: string; readonly C: React.FC<{ readonly guide: boolean }>; readonly het: number; readonly giay: readonly number[]; readonly fps?: number }) => {
  const Luoi = () => (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {giay.map((g, i) => (
        <div key={g} style={{ position: "absolute", left: (i % COT) * RONG, top: Math.floor(i / COT) * CAO, width: RONG, height: CAO, overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 1080, height: 1920, transformOrigin: "0 0", transform: `scale(${s})` }}>
            <Sequence layout="none" width={1080} height={1920} showInTimeline={false}>
              <Freeze frame={Math.round(g * fps)}>
                <C guide />
              </Freeze>
            </Sequence>
          </div>
          <div style={{ position: "absolute", left: 6, top: 4, color: "#fff", fontSize: 22, fontWeight: 700 }}>{g.toFixed(1)}s</div>
        </div>
      ))}
    </AbsoluteFill>
  );
  // Dài bằng video: Freeze ở mốc g thì Sequence bên trong mới còn hiệu lực.
  return <Composition id={id} component={Luoi} durationInFrames={Math.round(het * fps)} fps={fps} width={COT * RONG} height={Math.ceil(giay.length / COT) * CAO} />;
};
