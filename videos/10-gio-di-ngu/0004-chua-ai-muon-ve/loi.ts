// Lời đề ở góc tranh, theo khổ. Mỗi dòng: [chữ, giây từng tiếng]. Mốc từ PhoWhisper, sai số khoảng nửa giây; tiếng đầu sau chỗ nghỉ chỉnh theo tiếng đàn.
export type Goc = "trên trái" | "trên phải" | "dưới trái" | "dưới phải";
export type Kho = {
  goc: Goc;
  mau: "mực" | "ngà";
  tan: number;
  dong: readonly (readonly [string, readonly number[]])[];
};

export const LOI: readonly Kho[] = [
  {
    goc: "dưới phải",
    mau: "mực",
    tan: 20.0,
    dong: [["Có nhớ ngày ấy không nhỉ?", [15.4, 15.7, 16.1, 16.5, 17.5, 18.3]]],
  },
  {
    goc: "dưới phải",
    mau: "mực",
    tan: 30.4,
    dong: [
      ["Cứ mỗi độ chiều buông", [20.9, 21.2, 21.5, 21.7, 22.3]],
      ["Lại chung một con thuyền nhỏ", [22.9, 23.4, 23.9, 24.3, 24.8, 25.2]],
      ["Chuyện trò đến tận khuya", [26.0, 27.0, 27.3, 28.1, 28.7]],
    ],
  },
  {
    goc: "trên trái",
    mau: "mực",
    tan: 42.0,
    dong: [
      ["Mai ghé bến sông nào", [31.0, 31.4, 31.6, 32.1, 32.5]],
      ["Mùa sau trời ra sao", [33.1, 33.8, 34.1, 34.6, 35.1]],
      ["Khi tóc mình bạc như lau", [35.7, 36.0, 36.3, 36.7, 37.2, 37.6]],
      ["Còn ngồi đây nữa không?", [38.7, 39.2, 39.8, 40.1, 40.8]],
    ],
  },
  {
    goc: "trên trái",
    mau: "ngà",
    tan: 57.8,
    dong: [
      ["Đèn chài vừa chớm đỏ", [43.4, 44.2, 44.9, 45.2, 45.8]],
      ["Trăng non vừa qua đồi", [47.0, 47.9, 48.2, 48.7, 49.2]],
      ["Một mái chèo khẽ động", [50.4, 51.3, 52.0, 52.3, 52.8]],
      ["Vỡ cả một khoảng trời", [53.9, 54.3, 55.1, 55.5, 56.3]],
    ],
  },
  {
    goc: "trên phải",
    mau: "ngà",
    tan: 66.2,
    dong: [
      ["Khoan chèo, người ơi,", [59.0, 60.3, 60.7, 61.1]],
      ["khoan chèo", [61.5, 62.1]],
      ["Chờ trăng liền bóng,", [62.9, 63.3, 63.5, 63.8]],
      ["ta theo trăng về", [64.4, 64.6, 65.0, 65.5]],
    ],
  },
  {
    goc: "trên trái",
    mau: "ngà",
    tan: 75.0,
    dong: [
      ["Mây về đâu, nước về đâu", [66.4, 66.9, 67.4, 68.0, 68.4, 69.0]],
      ["Chuyện ngày ấy", [69.3, 69.5, 69.9]],
      ["kể đến đâu rồi nhỉ?", [70.4, 70.7, 71.1, 71.5, 72.4]],
    ],
  },
  {
    goc: "trên trái",
    mau: "mực",
    tan: 104.0,
    dong: [
      ["Có những điều thật lạ", [91.4, 91.8, 92.1, 92.7, 93.1]],
      ["Càng lâu càng nhớ ra", [94.0, 94.9, 95.3, 95.7, 96.5]],
      ["Như hôm mưa đầy khoang nhỏ", [97.4, 98.1, 98.3, 98.8, 99.2, 100.0]],
      ["Hai đứa cười nghiêng ngả", [100.8, 101.3, 101.7, 102.2, 102.9]],
    ],
  },
  {
    goc: "trên phải",
    mau: "mực",
    tan: 117.6,
    dong: [
      ["Còn bao lời từng hứa", [104.8, 105.2, 105.6, 105.8, 106.2]],
      ["Tưởng còn nguyên cả đời", [108.3, 108.7, 109.1, 109.4, 110.1]],
      ["Mà giờ ngồi nghĩ lại", [111.3, 111.9, 112.2, 112.6, 113.1]],
      ["Quên gần hết mất rồi", [113.8, 114.4, 114.8, 115.7, 116.5]],
    ],
  },
  {
    goc: "trên trái",
    mau: "mực",
    tan: 129.5,
    dong: [
      [
        "Đêm qua nghe tiếng chèo khua",
        [120.0, 120.4, 120.8, 121.2, 121.7, 122.3],
      ],
      [
        "Thấy ai ngồi nơi mũi thuyền",
        [122.6, 123.5, 123.9, 124.1, 124.6, 125.2],
      ],
      [
        "Vẫn cười vì chuyện không đâu",
        [126.1, 126.8, 127.5, 127.8, 128.3, 128.9],
      ],
    ],
  },
  {
    goc: "trên trái",
    mau: "ngà",
    tan: 136.4,
    dong: [
      ["Tỉnh ra,", [129.7, 130.6]],
      ["chỉ còn trăng nghiêng", [132.3, 133.1, 133.6, 134.2]],
    ],
  },
  {
    goc: "trên phải",
    mau: "ngà",
    tan: 144.0,
    dong: [
      ["Khoan chèo, người ơi,", [137.6, 138.5, 138.8, 139.2]],
      ["khoan chèo", [139.6, 140.2]],
      ["Trăng liền bóng,", [140.8, 141.4, 141.7]],
      ["chỉ trăng theo ta về", [142.4, 142.7, 143.0, 143.3, 143.6]],
    ],
  },
  {
    goc: "trên trái",
    mau: "ngà",
    tan: 152.4,
    dong: [
      ["Mây về đâu, nước về đâu", [144.2, 144.9, 145.4, 146.1, 146.5, 147.1]],
      ["Chuyện ngày ấy", [147.4, 147.7, 148.0]],
      ["kể đến đâu rồi nhỉ?", [148.5, 148.8, 149.3, 149.6, 150.5]],
    ],
  },
  {
    goc: "trên trái",
    mau: "mực",
    tan: 159.8,
    dong: [
      ["Sau này mới biết", [153.9, 154.4, 154.7, 154.9]],
      ["Sông nào có rộng đâu", [156.7, 157.5, 157.9, 158.2, 158.7]],
    ],
  },
  {
    goc: "dưới phải",
    mau: "mực",
    tan: 169.2,
    dong: [
      ["Chẳng qua ngày ấy...", [161.0, 161.9, 162.1, 162.5]],
      ["Chưa ai muốn về.", [164.8, 165.9, 166.3, 167.4]],
    ],
  },
];
