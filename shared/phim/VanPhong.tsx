// Nền văn phòng vẽ bằng code, nét viền cùng kiểu nhân vật. Rộng hơn khung hình để máy trôi không hở mép.
import type { CSSProperties } from "react";

const NET = { stroke: "#1b1b1b", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const PHONG = { rong: 2600, cao: 1300, san: 930 };

export const VanPhong: React.FC<{ style?: CSSProperties }> = ({ style }) => (
  <svg viewBox={`0 0 ${PHONG.rong} ${PHONG.cao}`} width={PHONG.rong} height={PHONG.cao} style={{ display: "block", flex: "none", ...style }}>
    <rect width={PHONG.rong} height={PHONG.san} fill="#d8d2c2" />
    <rect y={650} width={PHONG.rong} height={PHONG.san - 650} fill="#c3bba6" />
    <line x1={0} y1={650} x2={PHONG.rong} y2={650} {...NET} strokeWidth={4} />
    <rect y={PHONG.san} width={PHONG.rong} height={PHONG.cao - PHONG.san} fill="#8d8474" />
    <rect y={PHONG.san - 26} width={PHONG.rong} height={26} fill="#a59c88" {...NET} strokeWidth={4} />
    {/* cửa ra vào */}
    <g {...NET}>
      <rect x={150} y={270} width={300} height={634} fill="#8a6a4c" />
      <rect x={185} y={310} width={230} height={230} fill="#a7c4cc" />
      <circle cx={420} cy={610} r={13} fill="#d9c27a" />
    </g>
    {/* bảng trắng có biểu đồ đi xuống */}
    <g {...NET}>
      <rect x={560} y={250} width={430} height={270} fill="#f4f3ee" />
      <polyline points="610,310 700,350 770,335 850,420 935,460" fill="none" stroke="#a52f2b" strokeWidth={9} />
      <polyline points="600,290 600,480 950,480" fill="none" />
    </g>
    {/* cửa sổ nhìn ra phố */}
    <g {...NET}>
      <rect x={1100} y={210} width={620} height={360} fill="#bcd6df" />
      <path d="M1100 570V430h90v-70h100v120h80V310h110v190h90V390h110v180z" fill="#8fa9b5" strokeWidth={4} />
      <line x1={1410} y1={210} x2={1410} y2={570} />
      <rect x={1080} y={570} width={660} height={24} fill="#efece3" />
    </g>
    {/* đồng hồ */}
    <g {...NET}>
      <circle cx={1860} cy={280} r={62} fill="#f7f6f1" />
      <polyline points="1860,238 1860,280 1892,296" fill="none" />
    </g>
    {/* tủ hồ sơ */}
    <g {...NET}>
      <rect x={1980} y={360} width={420} height={544} fill="#76808a" />
      <line x1={1980} y1={540} x2={2400} y2={540} />
      <line x1={1980} y1={720} x2={2400} y2={720} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={2000 + i * 54} y={394 + (i % 3) * 8} width={46} height={146 - (i % 3) * 8} fill={["#b5483f", "#d9b45b", "#5f86a5"][i % 3]} strokeWidth={4} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={2010 + i * 58} y={584} width={48} height={136} fill={["#6f9468", "#efece3"][i % 2]} strokeWidth={4} />
      ))}
      <rect x={2150} y={796} width={80} height={18} fill="#c9ced2" strokeWidth={4} />
    </g>
  </svg>
);

// Bàn làm việc đứng trước nhân vật. Rộng 760, cao 330.
export const Ban: React.FC = () => (
  <svg viewBox="0 0 760 420" width={760} height={420} style={{ display: "block", flex: "none", overflow: "visible" }}>
    <g {...NET}>
      <rect x={50} y={160} width={660} height={256} fill="#7a5a3e" />
      <rect x={470} y={200} width={200} height={90} fill="#8b6848" />
      <rect x={545} y={236} width={50} height={14} fill="#d9c27a" strokeWidth={4} />
      <rect x={10} y={126} width={740} height={40} rx={8} fill="#a57c55" />
      <path d="M250 126l-26-120h210l26 120z" fill="#525a62" />
      <rect x={556} y={66} width={56} height={60} rx={8} fill="#f4f3ee" />
      <path d="M612 80c34-4 34 36 0 32" fill="none" />
    </g>
  </svg>
);
