// HÌNH TẠM và khung mẫu, chờ ảnh ChatGPT (PROMPTS-HA-NHAN.md). Áo thụng tay rộng (đạo bào) vẽ bằng vector, trùng điểm cổ, vai, đất của thân trong gau/neo.json nên lắp chung đầu và tay.
import { Img } from "remotion";

export type MauThung = { ao: string; toi: string; vien: string; dai: string; non?: boolean };
export const BO_THUNG = {
  // nhân vật chính, người dùng tả 29/12/2026: áo xanh, mũ rơm, ngọc bội ở lưng
  "ha-nhan": { ao: "#5b88b5", toi: "#3d658e", vien: "#f3ecdb", dai: "#2f4560", non: true },
} satisfies Record<string, MauThung>;

const DEN = "#141414";
const DA = "#f6ebe7";
const NET = { stroke: DEN, strokeWidth: 8, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const NEP = { fill: "none", strokeWidth: 6, strokeLinecap: "round" } as const;
const Khung: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1024} height={1536} viewBox="0 0 1024 1536" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

// Thân trên: vai, cổ, vạt trái đè vạt phải (nhìn từ trước thành chữ y). Vẽ theo dáng đứng, dáng ngồi dời xuống.
const Nguc: React.FC<{ m: MauThung }> = ({ m }) => (
  <>
    <path d="M468 640 C430 648 398 662 384 700 C372 780 374 890 380 985 L642 985 C652 890 656 780 652 700 C640 662 606 648 570 640 Z" fill={m.ao} {...NET} />
    <path d="M468 592 L466 668 L505 730 L572 668 L570 592 Z" fill={DA} {...NET} />
    <ellipse cx={519} cy={592} rx={51} ry={14} fill={DA} {...NET} />
    <path d="M452 634 L478 640 L522 742 L500 790 Z" fill={m.vien} {...NET} />
    <path d="M582 632 C590 640 594 650 592 662 L436 958 L392 958 L556 650 Z" fill={m.vien} {...NET} />
  </>
);

const Dai: React.FC<{ m: MauThung }> = ({ m }) => (
  <>
    <path d="M376 948 C460 966 560 966 648 948 L650 1004 C560 1022 460 1022 374 1004 Z" fill={m.dai} {...NET} />
  </>
);

// Ngọc bội treo ở đai lưng: (x, y) là tâm miếng ngọc, day là chiều dài dây phía trên
const NgocBoi: React.FC<{ x: number; y: number; day: number; tua: number }> = ({ x, y, day, tua }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 ${-day} V-34`} stroke="#b8322a" strokeWidth={9} strokeLinecap="round" />
    <path d={`M-13 44 L-18 ${tua} H18 L13 44 Z`} fill="#c8372e" {...NET} strokeWidth={6} />
    <path d={`M-5 60 L-7 ${tua - 8} M6 60 L7 ${tua - 8}`} stroke="#7d1d18" strokeWidth={4} strokeLinecap="round" />
    <circle r={38} fill="#8fd6a4" {...NET} />
    <circle r={12} fill="#f3ecdb" {...NET} strokeWidth={6} />
    <path d="M-25 -9 C-22 -19 -15 -25 -6 -27" stroke="#e4f8e8" strokeWidth={6} strokeLinecap="round" fill="none" />
  </g>
);

const Vay: React.FC<{ m: MauThung }> = ({ m }) => (
  <>
    {[
      [408, 1420],
      [556, 1440],
    ].map(([x, y]) => (
      <g key={x}>
        <path d={`M${x - 92} ${y + 8} C${x - 88} ${y - 34} ${x - 20} ${y - 52} ${x + 90} ${y - 44} L${x + 92} ${y + 10} Z`} fill="#2f2f2f" {...NET} />
        <path d={`M${x - 94} ${y + 8} H${x + 92} V${y + 26} H${x - 84} Z`} fill={m.vien} {...NET} strokeWidth={6} />
      </g>
    ))}
    <path d="M380 985 C362 1120 340 1270 322 1392 C440 1424 580 1428 704 1398 C690 1270 664 1120 642 985 Z" fill={m.ao} {...NET} />
    <path d="M324 1360 L322 1392 C440 1424 580 1428 704 1398 L700 1366 C580 1394 440 1390 324 1360 Z" fill={m.vien} {...NET} strokeWidth={6} />
    <path d="M430 1010 C420 1130 408 1250 400 1366" {...NET} fill="none" />
    <path d="M500 1040 C504 1130 500 1220 494 1300 M618 1050 C632 1140 644 1230 650 1310" stroke={m.toi} {...NEP} />
  </>
);

// Hai tay đút trong ống tay áo, để trước bụng
const TayDut: React.FC<{ m: MauThung }> = ({ m }) => (
  <>
    <path d="M398 672 C346 712 306 812 292 902 C284 960 330 1092 372 1128 C420 1128 462 1080 482 1000 L478 902 C450 890 424 880 412 860 Z" fill={m.ao} {...NET} />
    <path d="M636 668 C700 706 738 812 752 906 C758 976 700 1110 640 1146 C570 1140 490 1090 462 1016 C452 970 456 930 472 896 C530 900 590 886 622 850 Z" fill={m.ao} {...NET} />
    <path d="M472 896 C452 930 450 976 462 1016 C472 1042 488 1064 506 1082 C494 1020 492 960 504 897 Z" fill={m.vien} {...NET} strokeWidth={6} />
    <path d="M622 850 C628 800 626 770 620 740 M412 860 C404 810 406 780 412 750" {...NET} fill="none" />
    <path d="M700 890 C680 930 640 950 596 956 M706 960 C690 1010 660 1040 626 1056 M330 910 C344 940 366 956 396 962" stroke={m.toi} {...NEP} />
  </>
);

// Tay phía phải ảnh buông xuôi, dùng khi tay kia đang cử động
const TayBuong: React.FC<{ m: MauThung }> = ({ m }) => (
  <>
    <path d="M712 1070 C716 1100 726 1122 744 1126 C768 1128 782 1100 780 1062 Z" fill={DA} {...NET} />
    <path d="M636 668 C706 700 752 830 806 1040 C812 1064 800 1080 776 1084 C730 1094 676 1090 634 1070 C626 990 616 910 612 850 Z" fill={m.ao} {...NET} />
    <path d="M800 1016 L806 1040 C812 1064 800 1080 776 1084 C730 1094 676 1090 634 1070 L631 1036 C690 1054 750 1048 800 1016 Z" fill={m.vien} {...NET} strokeWidth={6} />
    <path d="M700 820 C716 870 724 930 726 990" stroke={m.toi} {...NEP} />
  </>
);

export const ThanThung: React.FC<{ m: MauThung; than: "dung" | "ngoi" | "thieu-tay"; style?: React.CSSProperties }> = ({ m, than, style }) => (
  <Khung style={style}>
    {than === "ngoi" ? (
      <>
        <g transform="translate(6 166)">
          <Nguc m={m} />
        </g>
        <path d="M396 1130 C300 1140 214 1200 204 1268 C196 1330 262 1366 350 1368 C470 1378 610 1378 700 1368 C790 1362 838 1326 826 1262 C812 1196 740 1140 646 1130 Z" fill={m.ao} {...NET} />
        <path d="M210 1300 C222 1346 280 1366 350 1368 C470 1378 610 1378 700 1368 C770 1364 816 1340 826 1296 C770 1330 700 1336 610 1338 C500 1344 400 1342 320 1334 C270 1330 230 1320 210 1300 Z" fill={m.vien} {...NET} strokeWidth={6} />
        <path d="M280 1230 C330 1268 400 1290 470 1296 M756 1226 C710 1268 640 1290 570 1298" stroke={m.toi} {...NEP} />
        <g transform="translate(6 166)">
          <TayDut m={m} />
        </g>
        <NgocBoi x={516} y={1292} day={44} tua={84} />
      </>
    ) : (
      <>
        <Vay m={m} />
        <Nguc m={m} />
        <Dai m={m} />
        <NgocBoi x={520} y={1188} day={180} tua={118} />
        {than === "dung" ? <TayDut m={m} /> : <TayBuong m={m} />}
      </>
    )}
  </Khung>
);

// Tay rời: lấy bàn tay từ ảnh tay có sẵn, che phần tay áo cũ bằng ống tay rộng. Gốc tọa độ là ảnh tay, vai ở (nx, ny).
export const TayThung: React.FC<{ m: MauThung; tay: string; neo: number[]; style: React.CSSProperties }> = ({ m, tay, neo: [nx, ny], style }) => (
  <div style={{ ...style, width: 485, height: 1024 }}>
    <svg width={485} height={1024} viewBox="0 0 485 1024" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path transform={`translate(${nx} ${ny})`} d="M-196 40 C-262 90 -286 250 -238 340 L-150 300 Z" fill={m.toi} {...NET} />
    </svg>
    <Img src={tay} style={{ position: "absolute", left: 0, top: 0, maxWidth: "none", clipPath: `polygon(0 0, ${nx - 170}px 0, ${nx - 170}px ${ny + 44}px, ${nx - 234}px ${ny + 146}px, ${nx - 234}px 1024px, 0 1024px)` }} />
    <svg width={485} height={1024} viewBox="0 0 485 1024" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${nx} ${ny})`}>
        <path d="M-6 -58 C40 -56 62 -20 60 30 C54 130 10 230 -60 300 C-110 344 -180 364 -238 340 C-216 250 -222 130 -196 40 C-160 62 -116 82 -78 92 C-66 40 -60 -10 -52 -30 C-42 -48 -26 -58 -6 -58 Z" fill={m.ao} {...NET} />
        <path d="M-196 40 C-222 130 -216 250 -238 340 C-222 346 -206 348 -190 347 C-172 256 -184 150 -160 58 Z" fill={m.vien} {...NET} strokeWidth={6} />
        <path d="M-78 92 C-50 110 -30 120 -10 146 M-60 230 C-86 256 -112 270 -140 276" stroke={m.toi} {...NEP} />
      </g>
    </svg>
  </div>
);

// Mũ rơm, nằm trước đầu, che đỉnh sọ. Tọa độ theo ảnh gau/dau.png. Ba sợi tóc của đầu gốc chọc thủng chóp mũ.
export const MuRom: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <svg width={1254} height={1254} viewBox="0 0 1254 1254" style={{ ...style, overflow: "visible" }}>
    <g transform="rotate(-5 625 260)" strokeLinejoin="round" strokeLinecap="round" stroke={DEN} fill="none">
      <path d="M622 -10 C622 -60 640 -92 672 -108 M644 -8 C650 -50 674 -74 710 -80 M664 0 C678 -26 700 -38 730 -36" strokeWidth={15} />
      <path d="M40 262 C150 176 380 150 625 150 C880 150 1100 176 1214 262 C1230 282 1216 296 1190 300 C1010 356 820 372 625 372 C430 372 240 356 64 300 C38 294 26 280 40 262 Z" fill="#e3b75a" strokeWidth={16} />
      <path d="M120 286 C300 326 460 340 625 340 C800 340 960 326 1134 286 M200 256 C330 296 480 312 625 312 C780 312 930 296 1050 256" stroke="#b98a35" strokeWidth={8} />
      <path d="M150 262 L128 302 M262 286 L246 332 M380 300 L370 350 M500 312 L496 360 M756 312 L762 360 M876 300 L888 350 M990 284 L1008 330 M1100 262 L1124 300" stroke="#b98a35" strokeWidth={7} />
      <path d="M386 268 C388 120 456 -4 625 -8 C796 -4 862 120 866 268 C790 300 470 300 386 268 Z" fill="#efc76b" strokeWidth={16} />
      <path d="M432 136 C520 168 730 168 818 136 M478 62 C560 90 690 90 772 62" stroke="#b98a35" strokeWidth={8} />
      <path d="M540 14 C510 70 498 130 494 186 M625 -2 V196 M712 14 C742 70 754 130 758 186" stroke="#b98a35" strokeWidth={7} />
      <path d="M390 208 C480 246 770 246 862 208 L866 268 C790 300 470 300 386 268 Z" fill="#2f4560" strokeWidth={14} />
      <path d="M52 268 L-4 246 M60 292 L4 306 M1200 264 L1252 236 M1206 288 L1262 296" stroke="#b98a35" strokeWidth={10} />
    </g>
  </svg>
);
