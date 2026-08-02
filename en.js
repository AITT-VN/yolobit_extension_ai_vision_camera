// English — AI Camera V2 (Yolo:Bit)

// ==== CATEGORY & GROUPS ====
Blockly.Msg.AICAMV2_GRP_CONNECT = "Connect";
Blockly.Msg.AICAMV2_GRP_FACE = "Face recognition";
Blockly.Msg.AICAMV2_GRP_COLOR = "Color recognition";
Blockly.Msg.AICAMV2_GRP_STREAM = "Stream video / AI";
Blockly.Msg.AICAMV2_GRP_QR = "QR code";

// ==== BLOCKS ====
Blockly.Msg.AICAMV2_INIT = "%1 init AI camera RX %2 TX %3";
Blockly.Msg.AICAMV2_FACE_KNOWN = "%1 detected known face ID %2";
Blockly.Msg.AICAMV2_FACE_ANY = "any";
Blockly.Msg.AICAMV2_FACE_UNKNOWN = "%1 detected an unknown face";
Blockly.Msg.AICAMV2_COLOR_NAME = "%1 recognized color is";
Blockly.Msg.AICAMV2_IS_COLOR = "%1 detected color %2";
Blockly.Msg.AICAMV2_CLASS = "%1 recognized class is";
Blockly.Msg.AICAMV2_CLASS_CONF = "%1 recognition confidence (%)";
Blockly.Msg.AICAMV2_IS_CLASS = "%1 recognized as %2 with confidence ≥ %3 %";
Blockly.Msg.AICAMV2_QR = "%1 QR code value";

// ==== TOOLTIPS ====
Blockly.Msg.AICAMV2_INIT_TOOLTIP = "Initialize AI Camera connection via UART. Select RX and TX pins on the robot (Yolo:Bit yellow port default: RX=P13, TX=P14). Fixed baud rate 115200.";
Blockly.Msg.AICAMV2_FACE_KNOWN_TOOLTIP = "True when camera recognizes a saved person. Pick a specific ID (1-5) to match only that person, or 'any' to match any saved face.";
Blockly.Msg.AICAMV2_FACE_UNKNOWN_TOOLTIP = "True when the camera sees a face that has not been saved (ID = 0).";
Blockly.Msg.AICAMV2_COLOR_NAME_TOOLTIP = "Returns the color name at frame center (string: RED, ORANGE, YELLOW, GREEN, CYAN, BLUE, PURPLE, PINK, BROWN, WHITE, GRAY, BLACK).";
Blockly.Msg.AICAMV2_IS_COLOR_TOOLTIP = "True when the color at frame center matches the selected color.";
Blockly.Msg.AICAMV2_CLASS_TOOLTIP = "Class name recognized from Stream video / Teachable Machine. Empty if none.";
Blockly.Msg.AICAMV2_CLASS_CONF_TOOLTIP = "Confidence (%) of the currently recognized class (0–100).";
Blockly.Msg.AICAMV2_IS_CLASS_TOOLTIP = "True when the recognized class matches the entered name AND confidence ≥ threshold %.";
Blockly.Msg.AICAMV2_QR_TOOLTIP = "String content of the most recently read QR code (QR code mode). Empty if none read.";

// ==== COLOR DROPDOWN ====
Blockly.Msg.AICAMV2_COLOR_RED = "red";
Blockly.Msg.AICAMV2_COLOR_ORANGE = "orange";
Blockly.Msg.AICAMV2_COLOR_YELLOW = "yellow";
Blockly.Msg.AICAMV2_COLOR_GREEN = "green";
Blockly.Msg.AICAMV2_COLOR_CYAN = "cyan";
Blockly.Msg.AICAMV2_COLOR_BLUE = "blue";
Blockly.Msg.AICAMV2_COLOR_PURPLE = "purple";
Blockly.Msg.AICAMV2_COLOR_PINK = "pink";
Blockly.Msg.AICAMV2_COLOR_BROWN = "brown";
Blockly.Msg.AICAMV2_COLOR_WHITE = "white";
Blockly.Msg.AICAMV2_COLOR_GRAY = "gray";
Blockly.Msg.AICAMV2_COLOR_BLACK = "black";
