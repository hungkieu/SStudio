import { locKhoi as loc } from "../khoi";
import tatCa from "./assets/vo.json";

export { dongKhoi, type Khoi } from "../khoi";
export const locKhoi = (ma: string) => loc(ma, tatCa);
