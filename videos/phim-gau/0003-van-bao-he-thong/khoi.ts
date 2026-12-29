import { locKhoi as loc } from "../../../shared/phim/khoi";
import tatCa from "./assets/vo.json";

export { dongKhoi, type Khoi } from "../../../shared/phim/khoi";
export const locKhoi = (ma: string) => loc(ma, tatCa);
