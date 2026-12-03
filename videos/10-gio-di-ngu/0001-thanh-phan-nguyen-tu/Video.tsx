// 10 giờ đi ngủ · 0001 · Nguyên tử to bằng sân bóng thì hạt nhân chỉ bằng viên bi | Hoá 10: Thành phần nguyên tử · Facebook 16:9
// Khung theo nhịp dùng chung: shared/beatVideo.tsx (giọng TTS liền một file, nhạc nền, khung tạm, chuyển cảnh giữa cụm).
// thanh-phan-nguyen-tu-facebook = cả video có giọng và nhạc nền. Composition từng cụm (thanh-phan-nguyen-tu-Bxx, không tiếng) giữ lại nếu cần ghép trên CapCut.
// Hình mỗi nhịp: SCENES trong scenes.tsx theo key "<cụm>-<câu bắt đầu>" (beats.ts).
import { Composition, Folder } from "remotion";
import { beatVideo, size } from "../../../shared/beatVideo";
import { BEATS } from "./beats";
import { SCENES } from "./scenes";
// Audio không vào git: giọng ở assets/vo/vo.mp3 (TTS CapCut, xem assets/SOURCES.md).
import vo from "./assets/vo.json";
import voMp3 from "./assets/vo/vo.mp3";

const { blocks, total, Block, Full } = beatVideo({ vo, beats: BEATS, scenes: SCENES, voice: voMp3 });

export const VideoThanhPhanNguyenTu = () => (
  <>
    <Composition id="thanh-phan-nguyen-tu-facebook" component={Full} durationInFrames={total} {...size} />
    <Folder name="thanh-phan-nguyen-tu-capcut">
      {blocks.map((b) => (
        <Composition key={b.id} id={`thanh-phan-nguyen-tu-${b.id}`} component={() => <Block id={b.id} />} durationInFrames={b.frames} {...size} />
      ))}
    </Folder>
  </>
);
