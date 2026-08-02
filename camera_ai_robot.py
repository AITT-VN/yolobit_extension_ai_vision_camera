"""
camera_ai_robot.py - Thu vien MicroPython cho Camera AI Robot (app.ohstem.vn)
Dieu khien robot qua UART ket noi voi Camera AI (cong vang P13/P14).
"""

import time
import machine

# Bien toan cuc UART
_uart = None
_last_recv_time = 0

# Cac nhan goi tu Camera AI (giao thuc "tu mo ta"): "NHAN:du_lieu"
_KNOWN_TAGS = ('OBJ', 'LINE', 'FACE', 'COLOR', 'CLASS', 'TRACK', 'QR')


def _split_tag(text):
    # Tach "NHAN:du_lieu" -> (nhan, du_lieu). Khong co nhan hop le -> ('', text).
    i = text.find(':')
    if i > 0:
        tag = text[:i].strip().upper()
        if tag in _KNOWN_TAGS:
            return tag, text[i + 1:].strip()
    return '', text


def camera_ai_init(rx_pin=13, tx_pin=14, baudrate=115200):
    # Khoi tao UART2 noi Camera AI. Chon chan RX/TX (mac dinh cong vang P13/P14 Yolo:Bit).
    global _uart, _last_recv_time
    import yolobit
    rx = getattr(yolobit, 'pin' + str(rx_pin), yolobit.pin13)
    tx = getattr(yolobit, 'pin' + str(tx_pin), yolobit.pin14)
    _uart = machine.UART(2, baudrate=baudrate, rx=rx.pin, tx=tx.pin)
    _uart.init(parity=None, stop=1, bits=8)
    _last_recv_time = time.ticks_ms()
    return _uart


# ================================================================
# NHAN DANG KHUON MAT + MAU SAC (doc UART)
# Camera gui: "FACE:<id>" (id>=1 da luu / 0 nguoi la / -1 khong co mat)
#             "COLOR:<TEN>" (RED, GREEN, BLUE, ... mau dang thay o tam)
# Cac block tu goi camera_ai_vision_update() de luon co du lieu moi nhat.
# ================================================================
_face_id = -1
_color_name = ''
_class_name = ''     # ten lop Stream video (Teachable Machine)
_class_conf = 0      # do tin cay (%) cua lop dang nhan
_qr_text = ''        # noi dung ma QR doc duoc gan nhat
_qr_time = 0         # thoi diem (ms) nhan QR gan nhat (de biet con dang detect khong)


def camera_ai_vision_update():
    # Doc goi UART moi nhat: cap nhat ket qua FACE / COLOR / CLASS / QR.
    global _uart, _last_recv_time, _face_id, _color_name, _class_name, _class_conf, _qr_text, _qr_time
    while _uart and _uart.any():
        ln = _uart.readline()
        if not ln:
            break
        try:
            text = ln.decode('utf-8').strip()
        except Exception:
            continue
        _last_recv_time = time.ticks_ms()
        tag, payload = _split_tag(text)   # tag tu dong chuan hoa HOA -> nhan ca face:/FACE:
        if tag == 'FACE':
            try:
                _face_id = int(payload)
            except Exception:
                pass
        elif tag == 'COLOR':
            _color_name = payload.strip().upper()   # chuan hoa HOA de camera_ai_is_color so khop dung
        elif tag == 'CLASS':
            # payload = "<ten lop>,<conf%>"  (vd "meo,87")
            i = payload.rfind(',')
            if i >= 0:
                _class_name = payload[:i].strip()
                try:
                    _class_conf = int(payload[i + 1:])
                except Exception:
                    _class_conf = 0
            else:
                _class_name = payload.strip()
                _class_conf = 0
        elif tag == 'QR':
            _qr_text = payload   # noi dung ma QR (giu nguyen, khong viet hoa)
            _qr_time = time.ticks_ms()


def camera_ai_face_known(face_id=0):
    # True neu nhan ra nguoi DA LUU.
    # face_id > 0: chi dung khi nhan dung ID do. face_id == 0: bat ky ID da luu (>=1).
    camera_ai_vision_update()
    if face_id and int(face_id) >= 1:
        return _face_id == int(face_id)
    return _face_id >= 1


def camera_ai_face_unknown():
    # True neu thay mat nhung CHUA LUU (id == 0).
    camera_ai_vision_update()
    return _face_id == 0


def camera_ai_color_name():
    # Ten mau dang thay o tam (chuoi: 'RED','GREEN',...). '' neu chua co.
    camera_ai_vision_update()
    return _color_name


def camera_ai_is_color(name):
    # True neu mau dang thay o tam dung bang 'name' (vd 'RED').
    camera_ai_vision_update()
    return _color_name == str(name).upper()


def camera_ai_class():
    # Ten lop nhan dang duoc tu Stream video (Teachable Machine). '' neu chua co.
    camera_ai_vision_update()
    return _class_name


def camera_ai_class_conf():
    # Do tin cay (%) cua lop dang nhan: 0..100.
    camera_ai_vision_update()
    return _class_conf


def camera_ai_is_class(name, min_conf=0):
    # True neu lop dang nhan == 'name' VA do tin cay >= min_conf (%).
    camera_ai_vision_update()
    n = str(name)
    return (_class_name == n or _class_name.upper() == n.upper()) and _class_conf >= min_conf


def camera_ai_qr(hold_ms=1500):
    # Noi dung ma QR khi DANG detect (chuoi). Tra '' (rong) neu khong thay QR
    # trong hold_ms gan day -> chi hien khi co ma trong khung, het thi de trong.
    camera_ai_vision_update()
    if _qr_time != 0 and time.ticks_diff(time.ticks_ms(), _qr_time) <= hold_ms:
        return _qr_text
    return ''
