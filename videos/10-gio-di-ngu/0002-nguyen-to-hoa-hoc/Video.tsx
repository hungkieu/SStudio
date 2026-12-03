// 10 giờ đi ngủ · 0002 · Không nguyên tử clo nào nặng 35,5 | Hoá 10: Nguyên tố hoá học, đồng vị · Facebook 16:9
// Khung theo nhịp dùng chung: shared/beatVideo.tsx. Hình mỗi nhịp: SCENES theo key "<cụm>-<câu bắt đầu>" (beats.ts); chưa có cảnh thì hiện khung tạm.
import { Composition } from "remotion";
import { beatVideo, size } from "../../../shared/beatVideo";
import { BEATS } from "./beats";
import { SCENES } from "./scenes";
// Audio không vào git: giọng ở assets/vo/vo.mp3 (TTS CapCut, xem assets/SOURCES.md).
import vo from "./assets/vo.json";
import voMp3 from "./assets/vo/vo.mp3";

const { total, Full } = beatVideo({ vo, beats: BEATS, scenes: SCENES, voice: voMp3 });

export const VideoNguyenToHoaHoc = () => <Composition id="nguyen-to-hoa-hoc-facebook" component={Full} durationInFrames={total} {...size} />;
