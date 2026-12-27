// Bảng phân cảnh từ giây 28 tới hết bài. `phach()` kéo mốc về phách gần nhất.
// "lao": cảnh lướt vào từ `huong`, để ở đầu đoạn và tiếng đàn mạnh. "tan": hòa dần, cho chỗ hát thầm.
import { phach as p } from "./gio";

export type Vat = {
  ten: string; // assets/vat/<ten>.png, đã tách bằng tach-vat.py
  den: number;
  tu: readonly [number, number]; // [0, 0]: hiện dần tại chỗ
  x: number; // tâm ngang, px
  cao: number;
  day?: number; // px hở dưới đáy; vật bị cắt ở đáy thì để âm
  troi?: readonly [number, number, number, number];
  tan?: readonly [number, number];
  lat?: boolean;
  dem?: boolean; // tối đi cho cảnh đêm
  mo?: number;
  lac?: number; // độ đung đưa quanh đầu trên (đèn)
  nghieng?: number; // độ xoay quanh chân, để ánh mắt hai người gặp nhau; nhớ để `day` âm cho khỏi hở đáy
};
export type Canh = {
  id: string;
  tu: number;
  nen: string; // assets/canh/<nen>.png, hoặc chieu, trang, giay
  vao: "lao" | "tan";
  huong?: readonly [number, number];
  dai?: number; // giây hòa
  may?: readonly [number, number, number, number, number, number]; // phóng, x, y lúc đầu → cuối
  vat?: readonly Vat[];
  mua?: number;
  vo?: readonly (readonly [number, number])[]; // mốc giây → độ vỡ của trăng dưới nước
  cham?: number; // giây mái chèo chạm nước
  gon?: number; // nước trong tranh gợn từ độ cao này trở xuống (0..1); bỏ trống: tranh đứng yên
  song?: number; // độ đậm lớp sóng phủ (SongNuoc), mặc định 1
  chan?: number; // chân trời của lớp sóng phủ, mặc định 0.6
  suong?: readonly [number, number]; // sương trắng phủ kín rồi tan
};
const PHAI = [1920, 0] as const;
const TRAI = [-1920, 0] as const;

export const CANH: readonly Canh[] = [
  {
    id: "chuyen-tro",
    tu: 28.0,
    nen: "giay",
    song: 0.35,
    vao: "tan",
    dai: 0.7,
    vat: [
      {
        ten: "nam",
        den: p(28.22),
        tu: [-1150, 0],
        x: 270,
        cao: 880,
        day: -60,
        nghieng: 8,
        troi: [-26, 0, 6, 0],
      },
      {
        ten: "nu-2",
        den: p(28.63),
        tu: [1500, 0],
        x: 790,
        cao: 880,
        day: -50,
        nghieng: 6,
        troi: [26, 0, -6, 0],
      },
    ],
  },
  {
    id: "ben-song",
    tu: p(31.21),
    nen: "ben-song",
    song: 0.9,
    vao: "lao",
    huong: PHAI,
    vat: [
      {
        ten: "may",
        den: p(33.38),
        tu: [-1700, 0],
        x: 1150,
        cao: 620,
        day: 330,
        troi: [0, 0, 150, 0],
        mo: 0.75,
      },
    ],
  },
  {
    id: "bac-dau",
    tu: 35.7,
    nen: "bac-dau",
    song: 0,
    vao: "tan",
    dai: 1.3,
    vat: [
      {
        ten: "lau-lon",
        den: p(37.19),
        tu: [900, 60],
        x: 1760,
        cao: 1120,
        day: -60,
        troi: [20, 0, -20, 0],
      },
    ],
  },
  {
    id: "den-chai",
    tu: p(43.15),
    nen: "den-chai",
    gon: 0.6,
    vao: "tan",
    dai: 1.4,
    vat: [
      {
        ten: "den",
        den: p(44.0),
        tu: [0, -1150],
        x: 1420,
        cao: 930,
        day: 180,
        lac: 5,
      },
    ],
  },
  {
    id: "trang-non",
    tu: p(47.0),
    nen: "trang-non",
    gon: 0.62,
    vao: "lao",
    huong: PHAI,
  },
  {
    id: "trang-vo",
    tu: p(50.0),
    nen: "trang-nuoc",
    chan: 0.02,
    song: 0.8,
    vao: "lao",
    huong: [0, 1080],
    vo: [
      [54.0, 0],
      [54.7, 1],
      [59, 0.8],
    ],
    cham: p(54.35),
    vat: [
      {
        ten: "mai-cheo",
        den: p(51.3),
        tu: [1500, -850],
        x: 1230,
        cao: 900,
        day: 230,
        troi: [0, 0, -30, 20],
        dem: true,
        tan: [57.4, 58.6],
      },
    ],
  },
  {
    id: "khoan-cheo",
    tu: p(59.04),
    nen: "trang",
    gon: 0.66,
    vao: "tan",
    dai: 1.4,
    may: [1.02, 0, 0, 1.07, 0, 8],
  },
  {
    id: "trang-lien",
    tu: 62.9,
    nen: "trang-nuoc",
    chan: 0.02,
    song: 0.8,
    vao: "tan",
    dai: 1,
    vo: [
      [62, 0.85],
      [64.6, 0],
    ],
    cham: -99,
  },
  {
    id: "theo-trang",
    tu: p(65.5),
    nen: "song-dem-1",
    gon: 0.6,
    vao: "lao",
    huong: PHAI,
    may: [1.1, 60, 0, 1.1, -60, 0],
    vat: [
      {
        ten: "may",
        den: p(66.39),
        tu: [-1900, 0],
        x: 1100,
        cao: 560,
        day: 500,
        troi: [0, 0, 200, 0],
        dem: true,
        mo: 0.55,
      },
    ],
  },
  {
    id: "ke-den-dau",
    song: 0.35,
    tu: 69.2,
    nen: "song-dem-2",
    gon: 0.6,
    vao: "tan",
    dai: 0.9,
    may: [1.15, 30, 0, 1.2, -30, 0],
    vat: [
      {
        ten: "nam",
        den: p(69.6),
        tu: [-1500, 0],
        x: 960,
        cao: 900,
        day: -60,
        nghieng: 8,
        troi: [-20, 0, 6, 0],
        dem: true,
      },
      {
        ten: "nu-2",
        den: p(70.27),
        tu: [900, 0],
        x: 1560,
        cao: 900,
        day: -50,
        nghieng: 6,
        troi: [20, 0, -6, 0],
        dem: true,
      },
    ],
  },
  {
    id: "sao-nhi-1",
    tu: p(75.44),
    nen: "song-dem-1",
    gon: 0.6,
    vao: "lao",
    huong: TRAI,
    may: [1.12, -90, 0, 1.12, 90, 0],
  },
  {
    id: "sao-nhi-2",
    tu: p(79.71),
    nen: "song-dem-2",
    gon: 0.6,
    vao: "lao",
    huong: PHAI,
    may: [1.12, 90, 0, 1.12, -90, 0],
    vat: [
      {
        ten: "lau-lon",
        den: p(80.14),
        tu: [-900, 60],
        x: 260,
        cao: 1080,
        day: -60,
        troi: [-20, 0, 10, 0],
        dem: true,
        lat: false,
      },
    ],
  },
  {
    id: "sao-nhi-3",
    tu: p(84.47),
    nen: "den-chai",
    gon: 0.6,
    vao: "lao",
    huong: PHAI,
    vat: [
      {
        ten: "den",
        den: p(85.3),
        tu: [0, -1150],
        x: 560,
        cao: 930,
        day: 180,
        lac: 5,
      },
    ],
  },
  {
    id: "dieu-la",
    song: 0.6,
    tu: 91.2,
    nen: "mua-song",
    vao: "tan",
    dai: 3,
    mua: 0.55,
    vat: [
      {
        ten: "nam",
        den: p(94.46),
        tu: [1100, 0],
        x: 1500,
        cao: 980,
        lat: true,
        troi: [16, 0, -10, 0],
      },
    ],
  },
  {
    id: "mua",
    tu: p(97.51),
    nen: "mua-2",
    vao: "lao",
    huong: PHAI,
    may: [1.02, 0, 0, 1.12, 0, -10],
    mua: 1,
  },
  {
    id: "tung-hua",
    song: 0.35,
    tu: p(104.45),
    nen: "mua-song",
    vao: "tan",
    dai: 1,
    mua: 0.6,
    vat: [
      {
        ten: "nam",
        den: p(104.86),
        tu: [-1100, 0],
        x: 330,
        cao: 960,
        day: -60,
        nghieng: 8,
        troi: [-26, 0, 6, 0],
      },
      {
        ten: "nu-2",
        den: p(105.31),
        tu: [1500, 0],
        x: 960,
        cao: 960,
        day: -50,
        nghieng: 6,
        troi: [26, 0, -6, 0],
        tan: [p(113.96), 116.8],
      },
    ],
  },
  {
    id: "mo",
    tu: 118.7,
    nen: "mo-mui-thuyen",
    song: 0.5,
    vao: "tan",
    dai: 2.4,
    may: [1, 0, 0, 1.08, 0, 0],
    vat: [
      {
        ten: "nu-mui-thuyen",
        den: p(123.03),
        tu: [0, 0],
        x: 960,
        cao: 540,
        day: 150,
        mo: 0.85,
        tan: [p(129.65) - 0.15, p(129.65) + 0.35],
      },
      {
        ten: "nu-diu-dang",
        den: p(126.13),
        tu: [1100, 0],
        x: 1520,
        cao: 980,
        troi: [20, 0, -14, 0],
        mo: 0.9,
        tan: [p(129.65) - 0.15, p(129.65) + 0.35],
      },
    ],
  },
  {
    id: "tinh-ra",
    tu: 132.2,
    nen: "trang-non",
    gon: 0.62,
    vao: "tan",
    dai: 1.6,
  },
  {
    id: "mot-minh",
    tu: p(136.6),
    nen: "trang-mot-minh",
    gon: 0.66,
    vao: "lao",
    huong: PHAI,
    may: [1.02, 0, 0, 1.07, 0, 8],
  },
  {
    id: "trang-lien-2",
    tu: p(140.96),
    nen: "trang-nuoc",
    chan: 0.02,
    song: 0.8,
    vao: "tan",
    dai: 1,
    vo: [[0, 0]],
    cham: -99,
    vat: [
      {
        ten: "nam-nhin-trang",
        den: p(142.3),
        tu: [-900, 0],
        x: 430,
        cao: 760,
        day: 10,
        troi: [-10, 0, 10, 0],
        dem: true,
      },
    ],
  },
  {
    id: "may-ve-dau",
    tu: p(144.25),
    nen: "song-dem-1",
    gon: 0.6,
    vao: "lao",
    huong: PHAI,
    may: [1.1, 60, 0, 1.1, -60, 0],
    vat: [
      {
        ten: "may",
        den: p(145.0),
        tu: [1900, 0],
        x: 900,
        cao: 560,
        day: 500,
        troi: [0, 0, -200, 0],
        dem: true,
        mo: 0.55,
      },
    ],
  },
  // Cùng khung với "ke-den-dau", chỗ người nữ bỏ trống
  {
    id: "con-mot",
    song: 0.35,
    tu: 147.3,
    nen: "song-dem-2",
    gon: 0.6,
    vao: "tan",
    dai: 0.9,
    may: [1.15, 30, 0, 1.2, -30, 0],
    vat: [
      {
        ten: "nam",
        den: p(147.96),
        tu: [-1500, 0],
        x: 960,
        cao: 900,
        day: -60,
        nghieng: 8,
        troi: [-20, 0, 6, 0],
        dem: true,
      },
    ],
  },
  {
    id: "song-hep",
    tu: p(153.23),
    nen: "song-hep",
    song: 0,
    vao: "tan",
    dai: 1.6,
    may: [1.22, 0, 0, 1, 0, 0],
    suong: [p(155.9), 158.3],
  },
  {
    id: "ngay-ay",
    tu: 161.0,
    nen: "chieu",
    gon: 0.66,
    vao: "tan",
    dai: 1.4,
    suong: [161.6, 163.2], // sương phủ kín rồi mới lộ cảnh sau, để hai con thuyền không chồng nhau
    may: [1, 0, 0, 1.08, 0, 0],
  },
  // Trống lớn: bốn nhát cắt nhớ lại, rồi thuyền trống
  {
    id: "nho-1",
    tu: p(169.26),
    nen: "ben-song",
    song: 0.9,
    vao: "lao",
    huong: PHAI,
  },
  { id: "nho-2", tu: p(170.13), nen: "mua-2", vao: "lao", huong: TRAI, mua: 1 },
  {
    id: "nho-3",
    tu: p(171.0),
    nen: "trang",
    gon: 0.66,
    vao: "lao",
    huong: PHAI,
  },
  {
    id: "ket",
    tu: p(172.72),
    nen: "ket",
    vao: "tan",
    dai: 1.6,
    may: [1.1, 0, 0, 1, 0, 0],
    suong: [173.4, 175.8], // như trên: thuyền đêm khuất hẳn rồi mới lộ thuyền trống
  },
];
