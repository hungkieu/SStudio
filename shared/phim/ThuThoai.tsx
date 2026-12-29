// Đoạn thử 15 giây, cũng là mẫu cách viết một đoạn phim bằng dữ liệu (khuôn ở canh.tsx).
import { Composition } from "remotion";
import { type CanhPhim, daiPhim, FPS, Phim } from "./canh";

const CANH: CanhPhim[] = [
  { goc: "toan", dai: 96, ai: "trai", matNghe: "may-ram-do-xet", cau: [{ tu: 0, noi: [15, 84], mat: "cuoi-guong-gao", chu: "Sếp ơi, mai cho em nghỉ một hôm." }] },
  {
    goc: "qua-vai",
    dai: 96,
    ai: "trai",
    cau: [
      { tu: 0, noi: [5, 46], mat: "liec-ngai-ngung", chu: "Tuần nào em cũng làm tới nửa đêm." },
      { tu: 46, noi: [46, 88], mat: "met-moi-quang-mat", latDau: true, chu: "Ba tuần rồi em chưa thấy mặt trời." },
    ],
  },
  {
    goc: "can",
    dai: 50,
    ai: "phai",
    cau: [
      { tu: 0, mat: "may-ram-do-xet" },
      { tu: 23, noi: [25, 40], mat: "may-ram-do-xet", chu: "Nghỉ?" },
    ],
  },
  { goc: "dap-ban", dai: 50, ai: "phai" },
  {
    goc: "qua-vai",
    dai: 84,
    ai: "phai",
    giat: 26,
    cau: [
      { tu: 0, noi: [3, 26], mat: "gian-meo-mat", chu: "Mặt trời à?" },
      { tu: 26, noi: [26, 78], mat: "quat-lech-may", chu: "Bật đèn bàn lên mà nhìn!" },
    ],
  },
  {
    goc: "can",
    dai: 74,
    ai: "trai",
    rung: true,
    cau: [
      { tu: 0, mat: "het-hoang-so", haMieng: true },
      { tu: 30, noi: [33, 58], mat: "cuoi-guong-gao", chu: "Dạ… em đùa thôi ạ." },
    ],
  },
];

// Xem vai khác trong cùng khuôn: --props với {"ao": {"trai": "ha-nhan", "phai": "sep"}}
const Doan: React.FC<{ ao: React.ComponentProps<typeof Phim>["ao"] }> = ({ ao }) => <Phim canh={CANH} ao={ao} />;

export const ThuThoai: React.FC = () => <Composition id="phim-thu-thoai" component={Doan} defaultProps={{ ao: { trai: "nhan-vien" as const, phai: "sep" as const } }} durationInFrames={daiPhim(CANH)} fps={FPS} width={1920} height={1080} />;
