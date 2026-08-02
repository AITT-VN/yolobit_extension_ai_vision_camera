// Tiếng Việt — AI Camera V2 (Yolo:Bit)

// ==== CATEGORY & GROUPS ====
Blockly.Msg.AICAMV2_GRP_CONNECT = "Kết nối";
Blockly.Msg.AICAMV2_GRP_FACE = "Nhận dạng khuôn mặt";
Blockly.Msg.AICAMV2_GRP_COLOR = "Nhận dạng màu sắc";
Blockly.Msg.AICAMV2_GRP_STREAM = "Stream video";
Blockly.Msg.AICAMV2_GRP_QR = "Mã QR";

// ==== BLOCKS ====
Blockly.Msg.AICAMV2_INIT = "%1 khởi tạo ai vision camera chân RX %2 TX %3";
Blockly.Msg.AICAMV2_FACE_KNOWN = "%1 phát hiện khuôn mặt đã lưu ID %2";
Blockly.Msg.AICAMV2_FACE_ANY = "bất kỳ";
Blockly.Msg.AICAMV2_FACE_UNKNOWN = "%1 phát hiện khuôn mặt lạ (chưa lưu)";
Blockly.Msg.AICAMV2_COLOR_NAME = "%1 màu sắc nhận dạng được là";
Blockly.Msg.AICAMV2_IS_COLOR = "%1 phát hiện ra màu %2";
Blockly.Msg.AICAMV2_CLASS = "%1 nhận dạng được là";
Blockly.Msg.AICAMV2_CLASS_CONF = "%1 độ tin cậy nhận dạng (%)";
Blockly.Msg.AICAMV2_IS_CLASS = "%1 nhận dạng là %2 và độ tin cậy ≥ %3 %";
Blockly.Msg.AICAMV2_QR = "%1 mã QR đọc được";

// ==== TOOLTIPS ====
Blockly.Msg.AICAMV2_INIT_TOOLTIP = "Khởi tạo kết nối Camera AI qua UART. Chọn chân RX và TX trên robot (mặc định cổng vàng Yolo:Bit: RX=P13, TX=P14). Tốc độ cố định 115200 khớp với camera.";
Blockly.Msg.AICAMV2_FACE_KNOWN_TOOLTIP = "Đúng (True) khi camera nhận ra người đã lưu. Chọn ID cụ thể (1–5) để chỉ khớp đúng người đó, hoặc 'bất kỳ' để khớp mọi khuôn mặt đã lưu.";
Blockly.Msg.AICAMV2_FACE_UNKNOWN_TOOLTIP = "Đúng (True) khi camera thấy một khuôn mặt nhưng chưa được lưu (ID = 0).";
Blockly.Msg.AICAMV2_COLOR_NAME_TOOLTIP = "Trả về tên màu ở tâm khung (chuỗi: RED, ORANGE, YELLOW, GREEN, CYAN, BLUE, PURPLE, PINK, BROWN, WHITE, GRAY, BLACK).";
Blockly.Msg.AICAMV2_IS_COLOR_TOOLTIP = "Đúng (True) khi màu ở tâm khung đúng bằng màu đã chọn.";
Blockly.Msg.AICAMV2_CLASS_TOOLTIP = "Tên lớp (class) nhận dạng được từ Stream video / Teachable Machine. Rỗng nếu chưa có.";
Blockly.Msg.AICAMV2_CLASS_CONF_TOOLTIP = "Độ tin cậy (%) của lớp đang nhận dạng (0–100).";
Blockly.Msg.AICAMV2_IS_CLASS_TOOLTIP = "Đúng (True) khi lớp nhận dạng đúng bằng tên đã nhập VÀ độ tin cậy ≥ ngưỡng %.";
Blockly.Msg.AICAMV2_QR_TOOLTIP = "Nội dung chuỗi của mã QR camera đọc được gần nhất (mode QR code). Rỗng nếu chưa đọc được mã nào.";

// ==== COLOR DROPDOWN ====
Blockly.Msg.AICAMV2_COLOR_RED = "đỏ";
Blockly.Msg.AICAMV2_COLOR_ORANGE = "cam";
Blockly.Msg.AICAMV2_COLOR_YELLOW = "vàng";
Blockly.Msg.AICAMV2_COLOR_GREEN = "xanh lá";
Blockly.Msg.AICAMV2_COLOR_CYAN = "xanh ngọc";
Blockly.Msg.AICAMV2_COLOR_BLUE = "xanh dương";
Blockly.Msg.AICAMV2_COLOR_PURPLE = "tím";
Blockly.Msg.AICAMV2_COLOR_PINK = "hồng";
Blockly.Msg.AICAMV2_COLOR_BROWN = "nâu";
Blockly.Msg.AICAMV2_COLOR_WHITE = "trắng";
Blockly.Msg.AICAMV2_COLOR_GRAY = "xám";
Blockly.Msg.AICAMV2_COLOR_BLACK = "đen";
