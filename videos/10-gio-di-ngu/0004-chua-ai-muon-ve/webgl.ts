// Vẽ một shader phủ kín canvas, với các ảnh làm texture x0, x1... Trả về hàm vẽ nhận giá trị uniform.
import { getRemotionEnvironment } from "remotion";

const VS =
  "attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
/** Đầu shader dùng chung: biến u (0..1), nhiễu n(), các texture. */
export const DAU = `precision highp float;varying vec2 u;uniform sampler2D x0;uniform sampler2D x1;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
`;

export const taoShader = (
  cv: HTMLCanvasElement,
  fs: string,
  anh: readonly TexImageSource[],
) => {
  const gl = cv.getContext("webgl2", { preserveDrawingBuffer: true });
  if (!gl) throw new Error("Không mở được WebGL (render thêm --gl=angle)");
  const pr = gl.createProgram()!;
  for (const [loai, ma] of [
    [gl.VERTEX_SHADER, VS],
    [gl.FRAGMENT_SHADER, DAU + fs],
  ] as const) {
    const s = gl.createShader(loai)!;
    gl.shaderSource(s, ma);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(s) ?? "Lỗi shader");
    gl.attachShader(pr, s);
  }
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const p = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  anh.forEach((a, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    ); // mipmap: lúc loang lấy mẫu mờ sẵn, không lộ vòng nét lặp
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(gl.getUniformLocation(pr, `x${i}`), i);
  });
  return (gt: Record<string, number | readonly [number, number]>) => {
    // Mất ngữ cảnh thì canvas trống mà không báo gì: khi render phải dừng, không để ra khung thiếu hình
    if (gl.isContextLost() && getRemotionEnvironment().isRendering)
      throw new Error("Mất ngữ cảnh WebGL khi render, giảm --concurrency");
    for (const [k, v] of Object.entries(gt)) {
      const u = gl.getUniformLocation(pr, k);
      if (typeof v === "number") gl.uniform1f(u, v);
      else gl.uniform2f(u, v[0], v[1]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};

export const napAnh = async (src: string) => {
  const a = new Image();
  a.src = src;
  await a.decode();
  return a;
};
