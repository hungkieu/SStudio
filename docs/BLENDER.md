# Chuyển động nhân vật trong Blender

## Dùng chuyển động Mixamo cho model nữ

Quy trình này dùng Blender 5.3 trên Windows và rig `root` của model Modern Female Character. Nhân vật đã có trọng số xương. Bản tải về chưa có Action hoạt ảnh. Model miễn phí của Alpen wolf, giấy phép Fab Standard License: dùng thương mại và sửa được, không phân phối lại riêng file asset. [Trang model trên Fab](https://www.fab.com/listings/468f4d31-a500-430d-b832-736cc9896aa2) · [Điều khoản Fab](https://www.fab.com/eula)

1. Trong Mixamo, chọn một nhân vật mẫu và chọn động tác trong mục **Animations**. Tải **FBX → Without Skin**, 30 fps cho quy trình studio. Có thể dùng chuyển động Mixamo trong video thương mại. [Thư viện Mixamo](https://www.mixamo.com/) · [Điều khoản của Adobe](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)
2. Chạy lệnh dưới đây trong một phiên PowerShell riêng. Đổi đường dẫn FBX và tên file đích cho từng động tác. File đích cần là tên mới.
3. Mở bản `.blend` mới, chọn rig `root` và mở **Dope Sheet → Action Editor**. Chọn Action `Mixamo - Digging` rồi phát Timeline. Trước khi dựng shot, xem lại tiếp xúc của bàn chân với sàn và tư thế tay tại các khung cầm đạo cụ.

## Lệnh mẫu với Digging.fbx

```powershell
Set-Location 'E:\Git\studio-v2'
$thuMucTamBlender = Join-Path $PWD 'out\thu-dong-tac-dao\_tam'
$duongDanTam = [ordered]@{
    TEMP = 'temp'
    TMP = 'temp'
    TMPDIR = 'temp'
    APPDATA = 'appdata'
    LOCALAPPDATA = 'localappdata'
    BLENDER_USER_RESOURCES = 'blender'
    CUDA_CACHE_PATH = 'cuda'
    MESA_SHADER_CACHE_DIR = 'mesa'
    __GL_SHADER_DISK_CACHE_PATH = 'shader'
    XDG_CACHE_HOME = 'cache'
}

foreach ($muc in $duongDanTam.GetEnumerator()) {
    $thuMuc = Join-Path $thuMucTamBlender $muc.Value
    New-Item -ItemType Directory -Force -Path $thuMuc | Out-Null
    [Environment]::SetEnvironmentVariable($muc.Key, $thuMuc, 'Process')
}

& 'E:\Programs\Blender\blender.exe' --background --factory-startup --disable-autoexec --python-exit-code 1 `
    'E:\Downloads\girl\girl.blend' --python 'scripts\retarget-mixamo.py' -- `
    'E:\Downloads\Digging.fbx' 'out\thu-dong-tac-dao\ban-tu-goc.blend'
```

Script đã kiểm tra với `Digging.fbx` trên `girl.blend` gốc. Blender tạo Action trên 52 xương, giữ khung 1–146 ở 30 fps và mở lại được texture từ thư mục tải về. Dùng **File → External Data → Pack Resources** nếu cần chuyển bản `.blend` sang máy khác.

Script khớp bộ xương Mixamo với rig này và ghi keyframe chuyển động tay, ngón tay, thân, chân và hông. Diễn xuất khuôn mặt, khóa chân bằng IK và gắn đạo cụ là các bước dựng riêng. Bản xem thử ở `out/thu-dong-tac-dao/` dùng góc máy toàn thân, có chỉnh chiều cao của đế giày theo sàn cho động tác đào. Giữ FBX, texture, `.blend` và clip xuất trong thư mục dữ liệu cục bộ hoặc `out/`.
