// Hỗ trợ cả Blockly cũ (Blockly.Python) và mới (pythonGenerator)
var PythonGen =
  typeof pythonGenerator !== "undefined"
    ? pythonGenerator
    : typeof Blockly !== "undefined" && Blockly.Python
      ? Blockly.Python
      : {};
if (!PythonGen) PythonGen = {};

const CameraAI_Color = "#68990d";

// Danh sách chân xếp tăng dần P0 → P20 (mặc định RX=P13, TX=P14 đặt trong block init)
var CameraAI_Pins = [
  ["P0", "0"],
  ["P1", "1"],
  ["P2", "2"],
  ["P3", "3"],
  ["P4", "4"],
  ["P5", "5"],
  ["P6", "6"],
  ["P7", "7"],
  ["P8", "8"],
  ["P9", "9"],
  ["P10", "10"],
  ["P11", "11"],
  ["P12", "12"],
  ["P13", "13"],
  ["P14", "14"],
  ["P15", "15"],
  ["P16", "16"],
  ["P19", "19"],
  ["P20", "20"],
];

// ── Icons (base64) ──────────────────────────────────────────────────────────
var ICON = {
  camera:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOCAxOCI+PHJlY3QgeD0iNSIgeT0iNyIgd2lkdGg9IjgiIGhlaWdodD0iNiIgcng9IjEuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuNCIvPjxsaW5lIHgxPSI5IiB5MT0iMTMiIHgyPSI5IiB5Mj0iMTciIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxLjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxsaW5lIHgxPSI2LjUiIHkxPSIzLjUiIHgyPSI2LjUiIHkyPSI3IiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48bGluZSB4MT0iMTEuNSIgeTE9IjMuNSIgeDI9IjExLjUiIHkyPSI3IiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=",
  face: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOCAxOCI+PGNpcmNsZSBjeD0iOSIgY3k9IjkiIHI9IjcuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuNCIvPjxjaXJjbGUgY3g9IjYuNSIgY3k9IjcuNSIgcj0iMS4xIiBmaWxsPSIjMDAwIi8+PGNpcmNsZSBjeD0iMTEuNSIgY3k9IjcuNSIgcj0iMS4xIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTYsMTEuNSBROSwxNC41IDEyLDExLjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxLjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==",
  color:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOCAxOCI+PGNpcmNsZSBjeD0iNS41IiBjeT0iNS41IiByPSIzLjgiIGZpbGw9IiNlNTM5MzUiLz48Y2lyY2xlIGN4PSIxMi41IiBjeT0iNS41IiByPSIzLjgiIGZpbGw9IiNmZmIzMDAiLz48Y2lyY2xlIGN4PSI1LjUiIGN5PSIxMi41IiByPSIzLjgiIGZpbGw9IiMxZTg4ZTUiLz48Y2lyY2xlIGN4PSIxMi41IiBjeT0iMTIuNSIgcj0iMy44IiBmaWxsPSIjNDNhMDQ3Ii8+PC9zdmc+",
  stream:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjEiIHk9IjUiIHdpZHRoPSIxMSIgaGVpZ2h0PSI5IiByeD0iMS41IiBzdHJva2Utd2lkdGg9IjEuMyIvPjxwb2x5Z29uIHBvaW50cz0iMTIsOCAxNyw2IDE3LDEyIDEyLDExIiBzdHJva2Utd2lkdGg9IjEuMyIvPjxjaXJjbGUgY3g9IjYiIGN5PSI5LjUiIHI9IjIuNSIgc3Ryb2tlLXdpZHRoPSIxLjMiLz48Y2lyY2xlIGN4PSI2IiBjeT0iOS41IiByPSIxIiBmaWxsPSIjMDAwIiBzdHJva2U9Im5vbmUiLz48L3N2Zz4=",
  qr: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOCAxOCI+PHJlY3QgeD0iMSIgeT0iMSIgd2lkdGg9IjciIGhlaWdodD0iNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIzIiBoZWlnaHQ9IjMiIGZpbGw9IiMwMDAiLz48cmVjdCB4PSIxMCIgeT0iMSIgd2lkdGg9IjciIGhlaWdodD0iNyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxyZWN0IHg9IjEyIiB5PSIzIiB3aWR0aD0iMyIgaGVpZ2h0PSIzIiBmaWxsPSIjMDAwIi8+PHJlY3QgeD0iMSIgeT0iMTAiIHdpZHRoPSI3IiBoZWlnaHQ9IjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48cmVjdCB4PSIzIiB5PSIxMiIgd2lkdGg9IjMiIGhlaWdodD0iMyIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjIiIGhlaWdodD0iMiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjEzIiB5PSIxMCIgd2lkdGg9IjIiIGhlaWdodD0iMiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjE2IiB5PSIxMCIgd2lkdGg9IjEiIGhlaWdodD0iNSIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjEwIiB5PSIxMyIgd2lkdGg9IjUiIGhlaWdodD0iMiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjEzIiB5PSIxNiIgd2lkdGg9IjQiIGhlaWdodD0iMSIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==",
};

// Helper: tạo field_image từ ICON object
function camIcon(name) {
  return {
    type: "field_image",
    src: ICON[name],
    width: 18,
    height: 18,
    alt: "*",
  };
}

// Import chung cho mọi block
function camImports() {
  PythonGen.definitions_["import_yolobit"] = "from yolobit import *";
  PythonGen.definitions_["import_camera_ai_robot"] =
    "from camera_ai_robot import *";
}

// ════════════════════════════════════════════════════════════════
// BLOCK 1: Khởi tạo Camera AI (UART cổng vàng P13-RX, P14-TX)
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_init"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_init",
      message0: Blockly.Msg.AICAMV2_INIT,
      previousStatement: null,
      nextStatement: null,
      args0: [
        camIcon("camera"),
        { type: "field_dropdown", name: "RX_PIN", options: CameraAI_Pins },
        { type: "field_dropdown", name: "TX_PIN", options: CameraAI_Pins },
      ],
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_INIT_TOOLTIP,
      helpUrl: "",
    });
    // Đặt giá trị mặc định
    this.setFieldValue("13", "RX_PIN");
    this.setFieldValue("14", "TX_PIN");
  },
};
PythonGen["camera_ai_init"] = function (block) {
  var rx = block.getFieldValue("RX_PIN");
  var tx = block.getFieldValue("TX_PIN");
  PythonGen.definitions_["import_machine"] = "import machine";
  PythonGen.definitions_["import_time"] = "import time";
  camImports();
  return "camera_ai_init(" + rx + ", " + tx + ")\n";
};

// ════════════════════════════════════════════════════════════════
// BLOCK 13: Nhận ra người đã lưu? — boolean
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_face_known"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_face_known",
      message0: Blockly.Msg.AICAMV2_FACE_KNOWN,
      args0: [
        camIcon("face"),
        {
          type: "field_dropdown",
          name: "FACE_ID",
          options: [
            [Blockly.Msg.AICAMV2_FACE_ANY, "0"],
            ["1", "1"],
            ["2", "2"],
            ["3", "3"],
            ["4", "4"],
            ["5", "5"],
          ],
        },
      ],
      output: null,
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_FACE_KNOWN_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_face_known"] = function (block) {
  var id = block.getFieldValue("FACE_ID");
  camImports();
  return ["camera_ai_face_known(" + id + ")", PythonGen.ORDER_NONE];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 14: Thấy người lạ (chưa lưu)? — boolean
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_face_unknown"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_face_unknown",
      message0: Blockly.Msg.AICAMV2_FACE_UNKNOWN,
      args0: [camIcon("face")],
      output: null,
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_FACE_UNKNOWN_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_face_unknown"] = function (block) {
  camImports();
  return ["camera_ai_face_unknown()", PythonGen.ORDER_NONE];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 15: Màu đang thấy — reporter
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_color_name"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_color_name",
      message0: Blockly.Msg.AICAMV2_COLOR_NAME,
      args0: [camIcon("color")],
      output: null,
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_COLOR_NAME_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_color_name"] = function (block) {
  camImports();
  return ["camera_ai_color_name()", PythonGen.ORDER_NONE];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 16: Thấy màu [dropdown]? — boolean
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_is_color"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_is_color",
      message0: Blockly.Msg.AICAMV2_IS_COLOR,
      output: null,
      args0: [
        camIcon("color"),
        {
          type: "field_dropdown",
          name: "COLOR",
          options: [
            [Blockly.Msg.AICAMV2_COLOR_RED, "RED"],
            [Blockly.Msg.AICAMV2_COLOR_ORANGE, "ORANGE"],
            [Blockly.Msg.AICAMV2_COLOR_YELLOW, "YELLOW"],
            [Blockly.Msg.AICAMV2_COLOR_GREEN, "GREEN"],
            [Blockly.Msg.AICAMV2_COLOR_CYAN, "CYAN"],
            [Blockly.Msg.AICAMV2_COLOR_BLUE, "BLUE"],
            [Blockly.Msg.AICAMV2_COLOR_PURPLE, "PURPLE"],
            [Blockly.Msg.AICAMV2_COLOR_PINK, "PINK"],
            [Blockly.Msg.AICAMV2_COLOR_BROWN, "BROWN"],
            [Blockly.Msg.AICAMV2_COLOR_WHITE, "WHITE"],
            [Blockly.Msg.AICAMV2_COLOR_GRAY, "GRAY"],
            [Blockly.Msg.AICAMV2_COLOR_BLACK, "BLACK"],
          ],
        },
      ],
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_IS_COLOR_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_is_color"] = function (block) {
  var c = block.getFieldValue("COLOR");
  camImports();
  return ["camera_ai_is_color('" + c + "')", PythonGen.ORDER_NONE];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 17: Stream video — tên lớp nhận dạng (reporter chuỗi)
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_class"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_class",
      message0: Blockly.Msg.AICAMV2_CLASS,
      args0: [camIcon("stream")],
      output: null,
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_CLASS_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_class"] = function (block) {
  camImports();
  return ["camera_ai_class()", PythonGen.ORDER_NONE];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 18: Stream video — độ tin cậy nhận dạng % (reporter số)
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_class_conf"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_class_conf",
      message0: Blockly.Msg.AICAMV2_CLASS_CONF,
      args0: [camIcon("stream")],
      output: null,
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_CLASS_CONF_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_class_conf"] = function (block) {
  camImports();
  return ["camera_ai_class_conf()", PythonGen.ORDER_NONE];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 19: Stream video — nhận dạng là [tên] & tin cậy ≥ [%]? (boolean)
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_is_class"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_is_class",
      message0: Blockly.Msg.AICAMV2_IS_CLASS,
      output: null,
      args0: [
        camIcon("stream"),
        { type: "field_input", name: "NAME", text: "meo" },
        { type: "field_number", name: "CONF", value: 80, min: 0, max: 100 },
      ],
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_IS_CLASS_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_is_class"] = function (block) {
  var name = block.getFieldValue("NAME");
  var conf = block.getFieldValue("CONF");
  camImports();
  return [
    "camera_ai_is_class('" + name + "', " + conf + ")",
    PythonGen.ORDER_NONE,
  ];
};

// ════════════════════════════════════════════════════════════════
// BLOCK 20: Mã QR đọc được (chuỗi) — reporter
// ════════════════════════════════════════════════════════════════
Blockly.Blocks["camera_ai_qr"] = {
  init: function () {
    this.jsonInit({
      type: "camera_ai_qr",
      message0: Blockly.Msg.AICAMV2_QR,
      args0: [camIcon("qr")],
      output: null,
      colour: CameraAI_Color,
      tooltip: Blockly.Msg.AICAMV2_QR_TOOLTIP,
      helpUrl: "",
    });
  },
};
PythonGen["camera_ai_qr"] = function (block) {
  camImports();
  return ["camera_ai_qr()", PythonGen.ORDER_NONE];
};
