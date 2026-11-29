// Mỗi video tự khai báo composition trong videos/NNNN-<slug>/Video.tsx rồi import vào đây.
// Shot: tự đăng ký từ shared/shots/catalog.json, không sửa ở đây.
import { Composition, Folder } from "remotion";
import { SHOT, shots } from "../shared/shots";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="shots">
      {shots.map((s) => (
        <Composition key={s.id} id={s.id} component={s.component} {...SHOT} />
      ))}
    </Folder>
  );
};
