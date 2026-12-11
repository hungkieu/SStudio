// Vật vẽ tạm bằng code cho 0007: dùng làm `fb` của Prop khi ảnh ChatGPT (PROMPTS.md "Bộ video 0007") chưa có.
// Có ảnh shared/assets/img/<tên>.png thì Prop tự dùng ảnh. Màu từ collage/mau dùng chung.
import type { ReactNode } from "react";
import { mau } from "../../../shared/shots/chung";
import { collage, paperSurface } from "../../../shared/shots/intro/collage";
import { Prop } from "../../../shared/collageKit";

export const GOLD = `color-mix(in srgb, ${mau.series[0]} 62%, ${collage.paper})`;
export const GREY = `color-mix(in srgb, ${collage.ivory} 55%, ${collage.ink})`;
const NOTE = `color-mix(in srgb, ${mau.up} 40%, ${collage.paper})`;

// Mặt tiền cửa hàng: mái sọc, cửa kính, cửa ra vào; shutter 0..1 = cửa cuốn kéo xuống; dark = tắt đèn.
export const ShopFace = ({
  w = 260,
  shutter = 0,
  dark = false,
  roof = collage.red,
}: {
  readonly w?: number;
  readonly shutter?: number;
  readonly dark?: boolean;
  readonly roof?: string;
}) => (
  <div
    style={{
      width: w,
      display: "flex",
      flexDirection: "column",
      filter: collage.shadow,
      flex: "none",
    }}
  >
    <div
      style={{
        height: w * 0.18,
        background: `repeating-linear-gradient(90deg, ${roof} 0 ${w / 8}px, ${collage.ivory} ${w / 8}px ${w / 4}px)`,
        clipPath: "polygon(4% 0, 96% 0, 100% 100%, 0 100%)",
      }}
    />
    <div
      style={{
        ...paperSurface(),
        height: w * 0.62,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: w * 0.08,
        padding: `0 ${w * 0.08}px`,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          flex: 2,
          height: "70%",
          background: dark ? collage.ink : collage.paleBlue,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            height: `${shutter * 100}%`,
            background: `repeating-linear-gradient(180deg, ${GREY} 0 8px, ${collage.ink} 8px 11px)`,
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          height: "80%",
          background: dark ? collage.ink : collage.blue,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            height: `${shutter * 100}%`,
            background: `repeating-linear-gradient(180deg, ${GREY} 0 8px, ${collage.ink} 8px 11px)`,
          }}
        />
      </div>
    </div>
  </div>
);
export const QuanCom = ({ w = 300 }: { readonly w?: number }) => (
  <Prop n="quan-com" w={w} fb={<ShopFace w={w} />} />
);
export const FastFood = ({
  w = 240,
  dark = false,
}: {
  readonly w?: number;
  readonly dark?: boolean;
}) => (
  <Prop
    n="cua-hang-an-nhanh"
    w={w}
    dim={dark}
    fb={<ShopFace w={w} roof={GOLD} dark={dark} />}
  />
);
export const Shutter = ({
  w = 200,
  p = 1,
}: {
  readonly w?: number;
  readonly p?: number;
}) =>
  p >= 1 ? (
    <Prop n="cua-hang-dong-cua" w={w} fb={<ShopFace w={w} shutter={1} />} />
  ) : (
    <ShopFace w={w} shutter={p} />
  );

export const Plate = ({ w = 110 }: { readonly w?: number }) => (
  <Prop
    n="dia-com"
    w={w}
    fb={
      <div
        style={{
          width: w,
          height: w * 0.62,
          borderRadius: "50%",
          ...paperSurface(),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          filter: collage.shadow,
        }}
      >
        <div
          style={{
            width: w * 0.6,
            height: w * 0.32,
            borderRadius: "50%",
            background: collage.paper,
            boxShadow: `inset ${w * 0.12}px 0 0 ${GOLD}`,
          }}
        />
      </div>
    }
  />
);

export const Crate = ({ w = 130 }: { readonly w?: number }) => (
  <Prop
    n="thung-hang"
    w={w}
    fb={
      <div
        style={{
          width: w,
          height: w * 0.8,
          ...paperSurface(collage.paper),
          boxShadow: `inset 0 ${w * 0.1}px 0 ${GOLD}`,
          filter: collage.shadow,
        }}
      />
    }
  />
);

// Phong bì lương, thick 0..1 = tiền nhô lên.
export const Envelope = ({
  w = 180,
  thick = 0.3,
}: {
  readonly w?: number;
  readonly thick?: number;
}) => (
  <div
    style={{
      width: w,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      filter: collage.shadow,
      flex: "none",
    }}
  >
    <div
      style={{
        width: w * 0.8,
        height: w * 0.12 + w * 0.3 * thick,
        background: NOTE,
        marginBottom: -w * 0.1,
      }}
    />
    <div
      style={{
        width: w,
        height: w * 0.62,
        ...paperSurface(),
        clipPath: "polygon(0 0, 50% 38%, 100% 0, 100% 100%, 0 100%)",
      }}
    />
  </div>
);

export const Tin = ({ w = 110 }: { readonly w?: number }) => (
  <Prop
    n="hop-ca"
    w={w}
    fb={
      <div
        style={{
          width: w,
          height: w * 0.55,
          borderRadius: w * 0.08,
          ...paperSurface(collage.paleBlue),
          boxShadow: `inset 0 ${w * 0.08}px 0 ${collage.ivory}`,
          filter: collage.shadow,
        }}
      />
    }
  />
);

export const Cloud = ({ w = 280 }: { readonly w?: number }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-end",
      filter: collage.shadow,
      flex: "none",
    }}
  >
    {[0.32, 0.46, 0.36].map((r, i) => (
      <div
        key={i}
        style={{
          width: w * r,
          height: w * r,
          borderRadius: "50%",
          background: GREY,
          marginLeft: i ? -w * 0.08 : 0,
        }}
      />
    ))}
  </div>
);

// Khung viền đỏ bao những người có hợp đồng; show 0..1.
export const RedFrame = ({
  show = 1,
  children,
}: {
  readonly show?: number;
  readonly children: ReactNode;
}) => (
  <div
    style={{
      display: "flex",
      gap: 14,
      padding: 22,
      outline: `8px solid color-mix(in srgb, ${collage.red} ${show * 100}%, transparent)`,
      outlineOffset: (1 - show) * 30,
    }}
  >
    {children}
  </div>
);

// Cái cân: tilt độ (dương = nghiêng phải), vật đặt trên hai đĩa.
export const Balance = ({
  tilt = 0,
  w = 680,
  left,
  right,
}: {
  readonly tilt?: number;
  readonly w?: number;
  readonly left?: ReactNode;
  readonly right?: ReactNode;
}) => {
  const pan = (item: ReactNode) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `rotate(${-tilt}deg)`,
        transformOrigin: "50% 0",
      }}
    >
      <div style={{ width: 4, height: 70, background: collage.ink }} />
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          minHeight: 10,
        }}
      >
        {item}
      </div>
      <div
        style={{
          width: w * 0.36,
          height: 18,
          borderRadius: "0 0 50% 50%",
          background: GOLD,
        }}
      />
    </div>
  );
  // ponytail: luôn vẽ bằng code vì đòn cân phải nghiêng theo lời; ảnh can-thang-bang chỉ dùng cho cân đứng yên.
  return (
    // Hai lớp chồng trong một ô grid: trụ + đế (từ đòn cân xuống), đòn cân + hai đĩa treo.
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        alignItems: "start",
        filter: collage.shadow,
        flex: "none",
      }}
    >
      <div
        style={{
          gridArea: "1 / 1",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ width: 16, height: 300, background: GOLD }} />
        <div
          style={{
            width: w * 0.4,
            height: 22,
            background: GOLD,
            borderRadius: 6,
          }}
        />
      </div>
      <div
        style={{
          gridArea: "1 / 1",
          width: w,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          transform: `rotate(${tilt}deg)`,
          borderTop: `12px solid ${GOLD}`,
        }}
      >
        {pan(left)}
        {pan(right)}
      </div>
    </div>
  );
};

export const Island = ({ w = 640 }: { readonly w?: number }) => (
  <Prop
    n="dao-nhiet-doi"
    w={w}
    fb={
      <div
        style={{
          width: w,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          filter: collage.shadow,
        }}
      >
        <div
          style={{
            width: w * 0.7,
            height: w * 0.22,
            background: `color-mix(in srgb, ${mau.up} 55%, ${collage.paper})`,
            borderRadius: "50% 50% 0 0",
          }}
        />
        <div
          style={{
            width: w,
            height: w * 0.08,
            ...paperSurface(collage.paleBlue),
          }}
        />
      </div>
    }
  />
);

export const Star = ({ s = 64 }: { readonly s?: number }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    style={{ flex: "none", filter: collage.shadow }}
  >
    <path
      d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z"
      fill={GOLD}
    />
  </svg>
);

// Thanh sàn lương (đỏ).
export const FloorBar = ({
  w = 600,
  h = 26,
}: {
  readonly w?: number;
  readonly h?: number;
}) => (
  <div
    style={{
      width: w,
      height: h,
      ...paperSurface(collage.red),
      filter: collage.shadow,
      flex: "none",
    }}
  />
);
