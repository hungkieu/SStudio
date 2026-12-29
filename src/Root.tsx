// Mỗi video tự khai báo composition trong videos/<kênh>/NNNN-<slug>/Video.tsx rồi import vào đây.
// Shot: tự đăng ký từ shared/shots/catalog.json, không sửa ở đây.
import { Composition, Folder } from "remotion";
import { SHOT, shots } from "../shared/shots";
import { CanhSan } from "../shared/phim/CanhSan";
import { HanhDong } from "../shared/phim/HanhDong";
import { MoKet } from "../shared/phim/mo-ket/MoKet";
import { BangHaNhan } from "../shared/phim/BangHaNhan";
import { ChumDau } from "../shared/phim/ChumDau";
import { ThuDongTac } from "../shared/phim/ThuDongTac";
import { ThuThoai } from "../shared/phim/ThuThoai";
import { Kho } from "../shared/phim/Kho";
import { ThuHaNhan } from "../shared/phim/ThuHaNhan";
import { ThuNet } from "../shared/phim/ThuNet";
import { ThuVai } from "../shared/phim/ThuVai";
import { VideoGioiThieu } from "../videos/phim-gau/0001-gioi-thieu/Video";
import { VideoQuaTrinhLamPhim } from "../videos/phim-gau/0002-qua-trinh-lam-phim/Video";
import { VideoVanBaoHeThong } from "../videos/phim-gau/0003-van-bao-he-thong/Video";
import { Video0001 } from "../videos/kinh-te-88/0001-gia-tri-so-do/Video";
import { VideoThanhPhanNguyenTu } from "../videos/10-gio-di-ngu/0001-thanh-phan-nguyen-tu/Video";
import { VideoNguyenToHoaHoc } from "../videos/10-gio-di-ngu/0002-nguyen-to-hoa-hoc/Video";
import { VideoDoDu } from "../videos/10-gio-di-ngu/0003-do-du/Video";
import { VideoChuaAiMuonVe } from "../videos/10-gio-di-ngu/0004-chua-ai-muon-ve/Video";
import { VideoChuaAiMuonVeDoc } from "../videos/10-gio-di-ngu/0004-chua-ai-muon-ve/VideoDoc";
import { VideoBongDen } from "../videos/10-gio-di-ngu/0005-bong-den/Video";
import { VideoHaiConMeo } from "../videos/10-gio-di-ngu/0006-hai-con-meo/Video";
import { VideoMocDiepPhiVu } from "../videos/10-gio-di-ngu/0007-moc-diep-phi-vu/Video";
import { VideoVingroupViecLam } from "../videos/kinh-te-88/0005-vingroup-tao-viec-lam/Video";
import { VideoGiaVangTuan0412 } from "../videos/kinh-te-88/0006-gia-vang-tuan-4-12/Video";
import { VideoLuongToiThieu } from "../videos/kinh-te-88/0007-luong-toi-thieu-mat-viec/Video";
import { VideoGiaVangTuan1112 } from "../videos/kinh-te-88/0008-gia-vang-tuan-11-12/Video";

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
      <Folder name="phim-gau">
        <BangHaNhan />
        <ChumDau />
        <ThuDongTac />
        <ThuThoai />
        <Kho />
        <ThuHaNhan />
        <ThuNet />
        <ThuVai />
        <Folder name="canh-san">
          <CanhSan />
          <HanhDong />
          <MoKet />
        </Folder>
        <Folder name="0001-gioi-thieu">
          <VideoGioiThieu />
        </Folder>
        <Folder name="0002-qua-trinh-lam-phim">
          <VideoQuaTrinhLamPhim />
          <VideoVanBaoHeThong />
        </Folder>
      </Folder>
      {/* Mỗi kênh một thư mục, mỗi video một thư mục con đặt đúng tên thư mục video (NNNN-slug). */}
      <Folder name="kinh-te-88">
        <Folder name="0001-gia-tri-so-do">
          <Video0001 />
        </Folder>
        <Folder name="0005-vingroup-tao-viec-lam">
          <VideoVingroupViecLam />
        </Folder>
        <Folder name="0006-gia-vang-tuan-4-12">
          <VideoGiaVangTuan0412 />
        </Folder>
        <Folder name="0007-luong-toi-thieu-mat-viec">
          <VideoLuongToiThieu />
        </Folder>
        <Folder name="0008-gia-vang-tuan-11-12">
          <VideoGiaVangTuan1112 />
        </Folder>
      </Folder>
      <Folder name="10-gio-di-ngu">
        <Folder name="0001-thanh-phan-nguyen-tu">
          <VideoThanhPhanNguyenTu />
        </Folder>
        <Folder name="0002-nguyen-to-hoa-hoc">
          <VideoNguyenToHoaHoc />
        </Folder>
        <Folder name="0003-do-du">
          <VideoDoDu />
        </Folder>
        <Folder name="0004-chua-ai-muon-ve">
          <VideoChuaAiMuonVe />
          <VideoChuaAiMuonVeDoc />
        </Folder>
        <Folder name="0005-bong-den">
          <VideoBongDen />
        </Folder>
        <Folder name="0006-hai-con-meo">
          <VideoHaiConMeo />
        </Folder>
        <Folder name="0007-moc-diep-phi-vu">
          <VideoMocDiepPhiVu />
        </Folder>
      </Folder>
    </>
  );
};
