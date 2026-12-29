// Xem riêng lời chào và lời kết trong Studio: phim-intro, phim-outro
import { Composition } from "remotion";
import { FPS } from "../canh";
import { ChieuKhoi } from "../khoi";
import { Intro } from "./Intro";
import { Outro } from "./Outro";

const XEM = ([["phim-intro", Intro], ["phim-outro", Outro]] as const).map(([id, k]) => ({ id, dai: k.dai, Hinh: () => <ChieuKhoi k={k} /> }));
export const MoKet: React.FC = () => <>{XEM.map(({ id, dai, Hinh }) => <Composition key={id} id={id} component={Hinh} durationInFrames={dai} fps={FPS} width={1920} height={1080} />)}</>;
