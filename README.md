# AI CAMERA V2 — Extension cho Yolo:Bit

Extension cho **Yolo:Bit** trên [app.ohstem.vn](https://app.ohstem.vn), đọc kết quả
nhận dạng từ module **AI Vision Camera** qua UART: **khuôn mặt**, **màu sắc**,
**lớp (Stream video)** và **mã QR**.

> Các khối *Object tracking*, *Line tracking*, *gửi lệnh camera ai* đang **ẩn tạm**
> trong [toolbox.xml](toolbox.xml) (bọc trong comment XML) — định nghĩa vẫn còn nguyên,
> bỏ comment là dùng lại được.

## Kết nối

UART, tốc độ cố định **115200**. Mặc định cổng vàng Yolo:Bit: camera TX → **P13** (RX),
camera RX → **P14** (TX), VCC → 5V/3V3, GND → GND.

## Khối lệnh

| Nhóm | Khối |
|------|------|
| Kết nối | khởi tạo ai vision camera chân RX \_ TX \_ |
| Khuôn mặt | phát hiện khuôn mặt đã lưu ID \_ · phát hiện khuôn mặt lạ (chưa lưu) |
| Màu sắc | màu sắc nhận dạng được là · phát hiện ra màu \_ |
| Stream video | nhận dạng được là · độ tin cậy nhận dạng (%) · nhận dạng là \_ và độ tin cậy ≥ \_ % |
| Mã QR | mã QR đọc được |

## Ví dụ

```python
from camera_ai_robot import *

camera_ai_init(13, 14)   # RX = P13, TX = P14

while True:
    if camera_ai_face_known(1):        # đúng người có ID 1
        print("Xin chào!")
    if camera_ai_is_color('RED'):
        print("Thấy màu đỏ")
    if camera_ai_is_class('meo', 80):  # lớp "meo", tin cậy ≥ 80%
        print("Đây là con mèo!")
    time.sleep_ms(100)
```

## Cấu trúc thư mục

| File | Vai trò |
|------|---------|
| `config.json` | Khai báo extension |
| `definition.js` | Khối Blockly + sinh mã Python |
| `toolbox.xml` | Bố cục khối trong toolbox |
| `en.js` / `vi.js` | Chuỗi hiển thị Anh / Việt |
| `camera_ai_robot.py` | Thư viện MicroPython trên Yolo:Bit |
| `poster.png` | Ảnh đại diện |
