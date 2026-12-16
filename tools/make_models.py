"""สร้างโมเดล low-poly (.glb) ทั้งหมดของ สิ่งประดิษฐ์เปลี่ยนโลก: ตัวละคร 3 ชุด หลอดไฟ โทรศัพท์ เครื่องบิน
รัน: python3 tools/make_models.py assets/models
หน่วยประมาณ 1 = ความสูงตัวละคร · แกน Y ชี้ขึ้น · จุดศูนย์กลางอยู่ที่พื้น
ชิ้นส่วนของสิ่งประดิษฐ์เดียวกันใช้พิกัดร่วมกัน วางที่ 0 0 0 แล้วประกอบพอดีกันเอง
"""
import sys
import numpy as np
import trimesh
from trimesh.creation import box, cylinder, icosphere, cone, capsule
from trimesh.transformations import rotation_matrix, translation_matrix

OUT = sys.argv[1] if len(sys.argv) > 1 else "assets"


def mat(hexcol, metal=0.0, rough=0.7, alpha=1.0):
    h = hexcol.lstrip("#")
    # glTF ต้องการสีแบบ linear: แปลงจากรหัสสี sRGB
    rgba = [(int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)] + [alpha]
    return trimesh.visual.material.PBRMaterial(
        baseColorFactor=rgba, metallicFactor=metal, roughnessFactor=rough,
        alphaMode="BLEND" if alpha < 1 else "OPAQUE")


class Model:
    def __init__(self):
        self.scene = trimesh.Scene()
        self.n = 0

    def add(self, mesh, color, pos=(0, 0, 0), rot=None, name=None, **kw):
        m = mesh.copy()
        if rot is not None:  # rot = (angle_deg, axis)
            m.apply_transform(rotation_matrix(np.radians(rot[0]), rot[1]))
        m.apply_translation(pos)
        m.visual = trimesh.visual.TextureVisuals(material=mat(color, **kw))
        self.n += 1
        self.scene.add_geometry(m, node_name=name or f"part{self.n}")
        return self

    def add_pivot(self, mesh, color, pivot, offset, name, parent=None, **kw):
        """ชิ้นที่ขยับได้: node อยู่ที่จุดหมุน (pivot) ตัวชิ้นเลื่อนออกไป offset ในพิกัดของ node"""
        m = mesh.copy()
        m.apply_translation(offset)
        m.visual = trimesh.visual.TextureVisuals(material=mat(color, **kw))
        self.n += 1
        self.scene.add_geometry(m, node_name=name, parent_node_name=parent,
                                transform=translation_matrix(pivot))
        return self

    def save(self, name):
        self.scene.export(f"{OUT}/{name}")
        print("saved", name, f"({self.n} pieces)")


X, Y, Z = [1, 0, 0], [0, 1, 0], [0, 0, 1]
UP = (-90, X)   # cylinder/cone ของ trimesh ชี้แกน Z: หมุนรอบ X -90° ให้ตั้งขึ้น (แกน Y)
SKIN = "#f2c9a0"


def chibi(m, ox=0.0, suit="#2f2a28", hair=None, beard=None, mustache=None, cap=None, tie="#c1121f"):
    """ตัวละครหัวโต: ขา ตัว แขน หัว ตา + ผม/เครา/หมวกตามคน"""
    for sx in (-0.09, 0.09):
        m.add(box([0.11, 0.2, 0.12]), "#1d1d1d", (ox + sx, 0.1, 0))            # ขา
    m.add(box([0.34, 0.3, 0.2]), suit, (ox, 0.35, 0))                          # ลำตัว
    m.add(box([0.1, 0.08, 0.02]), "#fafafa", (ox, 0.46, 0.1))                  # คอเสื้อ
    m.add(box([0.06, 0.12, 0.02]), tie, (ox, 0.42, 0.11))                      # เนคไท
    for side, sx in (("l", -0.21), ("r", 0.21)):                                # แขน (หมุนที่ไหล่ได้)
        arm = f"arm_{side}{round(ox * 100)}"
        m.add_pivot(box([0.08, 0.26, 0.09]), suit, (ox + sx, 0.47, 0), (0, -0.11, 0), arm)
        m.add_pivot(icosphere(1, 0.045), SKIN, (0, -0.26, 0), (0, 0, 0), arm + "_hand", parent=arm)
    m.add(icosphere(2, 0.24), SKIN, (ox, 0.72, 0))                              # หัว
    for sx in (-0.08, 0.08):
        m.add(icosphere(1, 0.03), "#141414", (ox + sx, 0.74, 0.21))            # ตา
    m.add(icosphere(1, 0.03), "#e8a87c", (ox, 0.69, 0.235))                     # จมูก
    if hair:
        cap_h = icosphere(2, 0.25); cap_h.apply_scale([1.02, 0.75, 1.0])
        m.add(cap_h, hair, (ox, 0.82, -0.03))                                   # ผมด้านบน
        for sx in (-0.21, 0.21):
            m.add(icosphere(1, 0.07), hair, (ox + sx, 0.74, -0.02))            # ผมข้างหู
    if beard:
        b = icosphere(2, 0.17); b.apply_scale([1.15, 0.9, 0.8])
        m.add(b, beard, (ox, 0.58, 0.1))                                        # เครา
    if mustache:
        mu = capsule(0.11, 0.025); mu.apply_transform(rotation_matrix(np.pi / 2, Y))
        m.add(mu, mustache, (ox, 0.655, 0.225))                                 # หนวด
    if cap:
        m.add(cylinder(0.25, 0.08, sections=16), cap, (ox, 0.9, -0.01), rot=UP)  # หมวกแก๊ป
        m.add(box([0.26, 0.02, 0.16]), cap, (ox, 0.87, 0.26))                  # ปีกหมวก
        # ไม่มีผมด้านบน (วิลเบอร์ศีรษะล้าน) มีแค่ผมข้างหู
        for sx in (-0.21, 0.21):
            m.add(icosphere(1, 0.06), "#6b4f3a", (ox + sx, 0.72, -0.03))


# ============ โทมัส เอดิสัน (สูทดำ ผมขาว โบว์แดง) ============
m = Model()
chibi(m, suit="#24201e", hair="#eeeeee", tie="#24201e")
for sx in (-0.045, 0.045):
    m.add(box([0.07, 0.05, 0.03]), "#c1121f", (sx, 0.455, 0.115))            # โบว์ไท
m.add(icosphere(1, 0.022), "#8f0d17", (0, 0.455, 0.13))                     # ปมโบว์
m.save("edison.glb")

# ============ อเล็กซานเดอร์ เกรแฮม เบลล์ ============
m = Model()
chibi(m, suit="#3a3f55", hair="#3b2416", beard="#3b2416", tie="#1d1d1d")
m.save("bell.glb")

# ============ โทรศัพท์ของเบลล์ (ค.ศ. 1876) ============
WOOD, BRASS, DARK = "#8a5a2b", "#c9a227", "#2a2a2a"
# ฐานไม้ (มีตั้งแต่เริ่ม)
m = Model()
m.add(box([0.9, 0.08, 0.5]), WOOD, (0, 0.04, 0))
m.add(box([0.08, 0.35, 0.08]), WOOD, (-0.25, 0.255, 0))
m.add(box([0.08, 0.35, 0.08]), WOOD, (0.25, 0.255, 0))
m.save("phone-base.glb")
# ชิ้นที่ 1: ปากพูด (กรวยทองเหลืองบนเสา ฝั่งซ้าย)
m = Model()
m.add(cylinder(0.05, 0.08, sections=12), BRASS, (-0.25, 0.47, 0), rot=UP, metal=0.6, rough=0.35)
m.add(cone(0.15, 0.24, sections=16), BRASS, (-0.25, 0.56, 0.16), rot=(180, Y), metal=0.6, rough=0.35)  # ปากกรวยหันมาด้านหน้า
m.add(cylinder(0.13, 0.015, sections=16), DARK, (-0.25, 0.56, 0.165))   # แผ่นรับเสียง
m.save("phone-mouthpiece.glb")
# ชิ้นที่ 2: หูฟัง (กระบอกบนเสา ฝั่งขวา)
m = Model()
m.add(cylinder(0.08, 0.28, sections=16), BRASS, (0.25, 0.5, 0.02), metal=0.6, rough=0.35)   # กระบอกหูฟังชี้มาด้านหน้า
m.add(cylinder(0.11, 0.04, sections=16), DARK, (0.25, 0.5, 0.17))
m.save("phone-earpiece.glb")
# ชิ้นที่ 3: สายไฟ (ขดคลื่นต่อสองฝั่ง)
m = Model()
pts = [(x, 0.12 + 0.05 * np.sin(x * 18), 0.18) for x in np.linspace(-0.25, 0.25, 15)]
for a, b in zip(pts[:-1], pts[1:]):
    seg = cylinder(0.014, segment=[a, b], sections=8)
    m.add(seg, "#c2410c")
for x in (-0.25, 0.25):
    m.add(cylinder(0.014, segment=[(x, 0.12, 0.18), (x, 0.3, 0.05)], sections=8), "#c2410c")
m.add(icosphere(1, 0.03), BRASS, (-0.25, 0.12, 0.18), metal=0.6)
m.add(icosphere(1, 0.03), BRASS, (0.25, 0.12, 0.18), metal=0.6)
m.save("phone-wire.glb")

# ============ พี่น้องไรท์ ============
m = Model()
chibi(m, ox=-0.27, suit="#4a4038", cap="#5b5b5b", tie="#2a2a2a")              # วิลเบอร์ (หมวกแก๊ป)
chibi(m, ox=0.27, suit="#2f2a28", hair="#4a3424", mustache="#3b2416", tie="#7a1d1d")  # ออร์วิลล์ (มีหนวด)
m.save("wright.glb")

# ============ เครื่องบินไรท์ ฟลายเออร์ (ค.ศ. 1903) ============
CLOTH, SPRUCE, METAL = "#efe6cf", "#b48a5a", "#6e6e6e"
# รางปล่อยเครื่อง (มีตั้งแต่เริ่ม)
m = Model()
m.add(box([0.06, 0.04, 1.6]), SPRUCE, (0, 0.02, 0))
m.add(box([0.3, 0.03, 0.08]), SPRUCE, (0, 0.05, 0.7))
m.save("plane-rail.glb")
# ชิ้นที่ 1: ปีกสองชั้น + เสาค้ำ + แพนหางและแพนหน้า
m = Model()
for y in (0.18, 0.5):
    m.add(box([1.6, 0.025, 0.28]), CLOTH, (0, y, 0))                          # ปีกล่าง/บน
for x in np.linspace(-0.7, 0.7, 6):
    for z in (-0.12, 0.12):
        m.add(cylinder(0.008, segment=[(x, 0.18, z), (x, 0.5, z)], sections=6), SPRUCE)
m.add(box([0.06, 0.06, 0.9]), SPRUCE, (-0.12, 0.08, 0.15))                    # สกีลงจอด
m.add(box([0.06, 0.06, 0.9]), SPRUCE, (0.12, 0.08, 0.15))
m.add(box([0.5, 0.02, 0.12]), CLOTH, (0, 0.34, 0.62))                          # แพนหน้า (elevator)
for x in (-0.1, 0.1):
    m.add(box([0.02, 0.24, 0.14]), CLOTH, (x, 0.34, -0.62))                    # แพนหาง (rudder)
m.add(cylinder(0.008, segment=[(0, 0.34, 0.14), (0, 0.34, 0.56)], sections=6), SPRUCE)
m.add(cylinder(0.008, segment=[(0, 0.34, -0.14), (0, 0.34, -0.56)], sections=6), SPRUCE)
m.save("plane-wings.glb")
# ชิ้นที่ 2: เครื่องยนต์ + โซ่ส่งกำลัง
m = Model()
m.add(box([0.22, 0.12, 0.16]), METAL, (0.12, 0.25, -0.02), metal=0.7, rough=0.4)
m.add(cylinder(0.05, 0.14, sections=12), "#3d3d3d", (0.12, 0.33, -0.02), rot=UP, metal=0.7)
m.add(box([0.12, 0.04, 0.1]), "#7a1d1d", (-0.12, 0.215, 0))                     # ที่นอนคว่ำของนักบิน
for x in (-0.25, 0.25):
    m.add(cylinder(0.01, segment=[(0.12, 0.25, -0.1), (x, 0.34, -0.15)], sections=6), "#1d1d1d")
m.save("plane-engine.glb")
# ชิ้นที่ 3: ใบพัด (1 อัน จุดหมุนอยู่ตรงกลาง · ใน A-Frame วาง 2 อันแล้วสั่งหมุน)
m = Model()
blade = box([0.03, 0.34, 0.012])
m.add(blade, SPRUCE, (0, 0, 0), rot=(12, Y))
m.add(cylinder(0.025, 0.04, sections=10), METAL, (0, 0, 0), metal=0.6)   # แกนใบพัดชี้แกน Z
m.save("plane-propeller.glb")


# ============ หลอดไฟของเอดิสัน: ไส้หลอด + แบตเตอรี่ ============
# หน่วยเดียวกับฉากใน index.html (ความกว้างการ์ด = 1) จุด 0,0,0 = ใต้ฐานหลอด
# กระเปาะแก้ว (glass.glb) นักศึกษาปั้นเอง: ทรงกลมรัศมี ~0.1 ศูนย์กลางที่ y 0.24
def rod(a, b, r=0.004):
    """แท่งกลมจากจุด a ไปจุด b"""
    a, b = np.array(a, float), np.array(b, float)
    seg = capsule(np.linalg.norm(b - a), r)          # capsule ชี้แกน Z
    seg.apply_translation([0, 0, np.linalg.norm(b - a) / 2])
    d = (b - a) / np.linalg.norm(b - a)
    seg.apply_transform(trimesh.geometry.align_vectors([0, 0, 1], d))
    seg.apply_translation(a)
    return seg

m = Model()
GREY, COIL = "#7a7a7a", "#c2410c"
m.add(rod((-0.02, 0.12, 0), (-0.02, 0.215, 0)), GREY, metal=0.6, rough=0.4)   # เสาซ้าย
m.add(rod((0.02, 0.12, 0), (0.02, 0.215, 0)), GREY, metal=0.6, rough=0.4)     # เสาขวา
pts = [(-0.02, 0.215), (-0.028, 0.255), (-0.01, 0.228), (0.0, 0.262),
       (0.01, 0.228), (0.028, 0.255), (0.02, 0.215)]                          # ขดเป็นรูปตัว M
for i, (a, b) in enumerate(zip(pts, pts[1:])):
    m.add(rod((*a, 0), (*b, 0), 0.0045), COIL, name=f"coil{i}")
m.add(cylinder(0.012, 0.012, sections=12), "#5a5a5a", (0, 0.124, 0), rot=UP)  # ฐานแก้วยึดเสา
m.save("filament.glb")

m = Model()
GREEN, ORANGE = "#2f7a5b", "#c2410c"
m.add(box([0.08, 0.1, 0.06]), GREEN, (0.2, 0.05, 0))                          # ตัวแบต
m.add(box([0.082, 0.025, 0.062]), "#e8e8e8", (0.2, 0.075, 0))                 # แถบฉลาก
m.add(cylinder(0.01, 0.02, sections=12), "#b0b0b0", (0.18, 0.11, 0), rot=UP, metal=0.7)  # ขั้ว +
m.add(cylinder(0.01, 0.02, sections=12), "#b0b0b0", (0.22, 0.11, 0), rot=UP, metal=0.7)  # ขั้ว -
m.add(box([0.012, 0.004, 0.003]), "#c1121f", (0.18, 0.125, 0.0))              # เครื่องหมาย +
m.add(box([0.004, 0.012, 0.003]), "#c1121f", (0.18, 0.125, 0.0))
wire = [(0.18, 0.12, 0.01), (0.15, 0.15, 0.03), (0.09, 0.06, 0.04), (0.055, 0.03, 0.03)]
for a, b in zip(wire, wire[1:]):
    m.add(rod(a, b, 0.005), ORANGE)                                            # สายไฟเข้าขั้วหลอด
m.save("battery.glb")

m = Model()
GLASS = "#cfe8ff"
# โปรไฟล์ด้านข้างของหลอด (รัศมี, ความสูง) แล้วหมุนรอบแกนตั้งให้เป็นทรงหยดน้ำคว่ำ
t = np.linspace(-np.pi / 2 + 0.55, np.pi / 2, 24)
prof = [(0.044, 0.13), (0.05, 0.16)] + [(0.1 * np.cos(a), 0.245 + 0.11 * np.sin(a)) for a in t]
prof[-1] = (0.0, prof[-1][1])
shell = trimesh.creation.revolve(np.array(prof), sections=40)
shell.apply_transform(rotation_matrix(np.radians(-90), X))               # revolve ใช้แกน Z → ตั้งขึ้นแกน Y
m.add(shell, GLASS, alpha=0.35, rough=0.1, name="shell")
m.add(cylinder(0.046, 0.012, sections=32), "#b8b8b8", (0, 0.126, 0), rot=UP, metal=0.6, rough=0.3)  # ปากขั้วโลหะ
m.add(icosphere(1, 0.008), GLASS, (0, 0.356, 0), alpha=0.5, name="shell-tip")  # จุกแก้วด้านบน
m.save("glass.glb")

m = Model()   # ฐานหลอด (มีตั้งแต่เริ่ม): แท่นไม้ + ขั้วเกลียวโลหะ
m.add(cylinder(0.065, 0.05, sections=32), "#8a5a2b", (0, 0.025, 0), rot=UP)
m.add(cylinder(0.07, 0.012, sections=32), "#6e4520", (0, 0.006, 0), rot=UP)
for i in range(4):                                                            # เกลียวขั้วหลอด
    m.add(cylinder(0.047 if i % 2 == 0 else 0.043, 0.018, sections=32), "#b8b8b8",
          (0, 0.059 + i * 0.018, 0), rot=UP, metal=0.7, rough=0.3)
m.save("bulb-base.glb")
