// Mỗi video tự khai báo composition trong videos/<kênh>/NNNN-<slug>/Video.tsx rồi import vào đây.
// Shot: tự đăng ký từ shared/shots/catalog.json, không sửa ở đây.
import { Composition, Folder } from "remotion";
import { SHOT, shots } from "../shared/shots";
import { Video0001 } from "../videos/kinh-te-88/0001-gia-tri-so-do/Video";
import { VideoThanhPhanNguyenTu } from "../videos/10-gio-di-ngu/0001-thanh-phan-nguyen-tu/Video";
import { VideoNguyenToHoaHoc } from "../videos/10-gio-di-ngu/0002-nguyen-to-hoa-hoc/Video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="shots">
        {shots.map((s) => (
          // _props: gợi ý từ catalog, shot bỏ qua. Studio chỉ hiện panel props khi defaultProps có khoá;
          // thử props ở tab JSON của panel (nút Studio trên /shots/ mở thẳng shot). Không lưu ngược vào file.
          <Composition key={s.id} id={s.id} component={s.component} defaultProps={{ _props: s.props }} {...SHOT} />
        ))}
      </Folder>
      <Folder name="videos">
        <Video0001 />
        <VideoThanhPhanNguyenTu />
        <VideoNguyenToHoaHoc />
      </Folder>
    </>
  );
};
