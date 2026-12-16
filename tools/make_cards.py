import random, sys
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def bg(d, pal, seed):
    random.seed(seed)
    for gy in range(8):
        for gx in range(8):
            x, y = gx*100, gy*100
            b = random.choice(pal); d.rectangle([x, y, x+100, y+100], fill=b)
            f = random.choice([c for c in pal if c != b]); k = random.randint(0, 5)
            if k == 0: d.ellipse([x+12,y+12,x+88,y+88], fill=f); d.ellipse([x+36,y+36,x+64,y+64], fill=b)
            elif k == 1:
                for i in range(8,100,24): d.rectangle([x+i,y+8,x+i+11,y+92], fill=f)
            elif k == 2: d.polygon([(x+50,y+6),(x+94,y+50),(x+50,y+94),(x+6,y+50)], fill=f); d.rectangle([x+42,y+42,x+58,y+58], fill=b)
            elif k == 3: s = random.choice([0,90,180,270]); d.pieslice([x+8,y+8,x+92,y+92], s, s+270, fill=f)
            elif k == 4: d.polygon([(x+8,y+92),(x+50,y+8),(x+92,y+92)], fill=f); d.ellipse([x+40,y+55,x+60,y+75], fill=b)
            else:
                for i in range(4):
                    for j in range(4):
                        if (i+j)%2 == 0: d.rectangle([x+i*25,y+j*25,x+i*25+24,y+j*25+24], fill=f)
            o = random.choice([c for c in pal if c not in (b,f)]); sx=x+random.randint(5,70); sy=y+random.randint(5,80)
            d.rectangle([sx,sy,sx+16,sy+10], fill=o)
def panel(d, col, poly):
    d.polygon(poly, fill=col)
def label(d, text, col, y=600, size=54):
    d.text((400, y), text, fill=col, font=ImageFont.truetype(FB, size), anchor="mm")

cards = {}
# 1 Edison (inventor)
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#111111","#fafafa","#c1121f","#f2b705"], 11)
panel(d, "#111111", [(130,170),(660,150),(680,660),(150,690)])
d.ellipse([290,210,510,430], fill="#f2c9a0")                       # face
d.pieslice([270,190,530,410], 180, 360, fill="#fafafa")             # white hair
d.ellipse([255,280,315,360], fill="#fafafa"); d.ellipse([485,280,545,360], fill="#fafafa")
d.ellipse([345,315,375,345], fill="#111"); d.ellipse([425,315,455,345], fill="#111")
d.arc([360,350,440,400], 20, 160, fill="#111", width=6)
d.rounded_rectangle([290,440,510,560], 30, fill="#3b2a20")
d.polygon([(370,445),(400,490),(430,445)], fill="#fafafa"); d.polygon([(370,460),(400,475),(370,490)], fill="#c1121f"); d.polygon([(430,460),(400,475),(430,490)], fill="#c1121f")
label(d, "EDISON", "#f2b705", 625, 62)
cards["edison-card.png"] = im
# 2 Filament
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#1b1b1b","#ff7b00","#ffffff","#00a6a6"], 22)
panel(d, "#fff8ee", [(150,150),(660,180),(640,670),(140,640)])
d.line([(330,520),(330,330)], fill="#555", width=10); d.line([(470,520),(470,330)], fill="#555", width=10)
pts=[(330,330),(365,250),(400,330),(435,250),(470,330)]
d.line(pts, fill="#ff7b00", width=16, joint="curve")
d.rectangle([300,520,500,580], fill="#1b1b1b")
for yy in range(530,580,14): d.line([(300,yy),(500,yy)], fill="#00a6a6", width=4)
label(d, "FILAMENT", "#1b1b1b", 620, 56)
cards["filament-card.png"] = im
# 3 Glass bulb
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#0b1d51","#ffffff","#3fc1ff","#ffd60a"], 33)
panel(d, "#0b1d51", [(160,140),(650,170),(670,650),(130,670)])
d.ellipse([260,180,540,460], fill="#bfe9ff", outline="#ffffff", width=10)
d.polygon([(320,420),(480,420),(450,520),(350,520)], fill="#bfe9ff", outline="#ffffff")
d.arc([300,220,420,340], 190, 260, fill="#ffffff", width=14)
d.rectangle([350,515,450,540], fill="#ffd60a")
label(d, "GLASS BULB", "#ffffff", 610, 54)
cards["glass-card.png"] = im
# 4 Battery
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#0f3d2e","#f5f5f5","#a7f432","#111111"], 44)
panel(d, "#f5f5f5", [(140,160),(670,140),(660,660),(160,650)])
d.rounded_rectangle([250,280,550,500], 24, fill="#0f3d2e")
d.rectangle([550,345,590,435], fill="#111111")
d.rectangle([270,300,380,480], fill="#a7f432")
d.text((440,390),"+",fill="#f5f5f5",font=ImageFont.truetype(FB,110),anchor="mm")
d.polygon([(390,170),(330,260),(380,260),(350,330),(440,230),(390,230),(420,170)], fill="#111111")
label(d, "BATTERY", "#0f3d2e", 590, 60)
cards["battery-card.png"] = im

def chibi_face(d, cx, cy, hair=None, beard=None, mustache=None, cap=None):
    d.ellipse([cx-95,cy-95,cx+95,cy+95], fill="#f2c9a0")
    if hair: d.pieslice([cx-105,cy-110,cx+105,cy+70], 180, 360, fill=hair)
    if cap:
        d.rectangle([cx-100,cy-115,cx+100,cy-60], fill=cap); d.rectangle([cx-20,cy-70,cx+125,cy-50], fill=cap)
    d.ellipse([cx-45,cy-15,cx-17,cy+13], fill="#111"); d.ellipse([cx+17,cy-15,cx+45,cy+13], fill="#111")
    if beard: d.chord([cx-100,cy-30,cx+100,cy+130], 0, 180, fill=beard)
    if mustache: d.ellipse([cx-40,cy+25,cx+40,cy+48], fill=mustache)
    if not beard: d.arc([cx-30,cy+20,cx+30,cy+60], 20, 160, fill="#111", width=6)

# ===== เบลล์ =====
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#2d1b4e","#f7f3e8","#e07a5f","#81b29a"], 55)
panel(d, "#f7f3e8", [(140,160),(660,140),(670,660),(150,680)])
chibi_face(d, 400, 330, hair="#3b2416", beard="#3b2416")
d.rounded_rectangle([300,450,500,540], 25, fill="#3a3f55")
label(d, "BELL", "#2d1b4e", 605, 66)
cards["bell-card.png"] = im
# ปากพูด
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#3d0c11","#ffe8a3","#d4a017","#ffffff"], 66)
panel(d, "#3d0c11", [(150,150),(670,170),(650,670),(130,650)])
d.polygon([(260,250),(260,470),(470,400),(470,320)], fill="#d4a017")
d.ellipse([220,245,300,475], fill="#ffe8a3", outline="#d4a017", width=10)
d.rectangle([470,330,560,390], fill="#d4a017"); d.rectangle([500,390,530,540], fill="#8a5a2b")
label(d, "MOUTHPIECE", "#ffe8a3", 610, 52)
cards["mouthpiece-card.png"] = im
# หูฟัง
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#003049","#fcbf49","#f77f00","#eae2b7"], 77)
panel(d, "#eae2b7", [(130,170),(650,140),(680,650),(160,670)])
d.rounded_rectangle([250,300,560,420], 40, fill="#f77f00")
d.ellipse([530,280,620,440], fill="#003049"); d.ellipse([555,320,595,400], fill="#fcbf49")
d.arc([170,250,300,470], 120, 240, fill="#003049", width=12); d.arc([130,220,300,500], 130, 230, fill="#003049", width=12)
label(d, "EARPIECE", "#003049", 590, 58)
cards["earpiece-card.png"] = im
# สายไฟ
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#1a1a1a","#ff006e","#ffffff","#3a86ff"], 88)
panel(d, "#ffffff", [(150,140),(660,165),(650,665),(140,640)])
pts=[(200+i*20, 380+int(70*__import__('math').sin(i*0.9))) for i in range(21)]
d.line(pts, fill="#ff006e", width=16, joint="curve")
for x,y in (pts[0],pts[-1]): d.ellipse([x-26,y-26,x+26,y+26], fill="#3a86ff")
label(d, "WIRE", "#1a1a1a", 590, 70)
cards["wire-card.png"] = im

# ===== พี่น้องไรท์ =====
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#0d3b66","#faf0ca","#f4d35e","#ee964b"], 99)
panel(d, "#0d3b66", [(140,150),(670,175),(655,670),(125,650)])
chibi_face(d, 290, 340, cap="#8d99ae")
chibi_face(d, 510, 340, hair="#4a3424", mustache="#3b2416")
label(d, "WRIGHT BROS.", "#f4d35e", 600, 54)
cards["wright-card.png"] = im
# ปีก
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#264653","#e9c46a","#f4a261","#ffffff"], 111)
panel(d, "#ffffff", [(130,150),(670,140),(660,660),(150,680)])
for y in (270,420): d.rectangle([170,y,630,y+30], fill="#264653")
for x in range(200,621,70): d.line([(x,300),(x,420)], fill="#f4a261", width=8)
d.rectangle([380,450,420,520], fill="#264653")
label(d, "WINGS", "#264653", 590, 70)
cards["wings-card.png"] = im
# เครื่องยนต์
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#212529","#f8f9fa","#e63946","#adb5bd"], 122)
panel(d, "#e63946", [(150,160),(660,140),(665,670),(140,655)])
d.rectangle([260,300,540,470], fill="#212529")
for x in range(285,520,45): d.rectangle([x,250,x+25,300], fill="#adb5bd")
d.ellipse([350,330,450,430], fill="#f8f9fa"); d.ellipse([385,365,415,395], fill="#212529")
label(d, "ENGINE", "#f8f9fa", 590, 66)
cards["engine-card.png"] = im
# ใบพัด
im = Image.new("RGB",(800,800)); d = ImageDraw.Draw(im)
bg(d, ["#2b2d42","#edf2f4","#8ac926","#ffca3a"], 133)
panel(d, "#2b2d42", [(140,140),(660,160),(670,670),(130,660)])
d.polygon([(400,370),(330,190),(380,180)], fill="#ffca3a"); d.polygon([(400,370),(470,550),(420,560)], fill="#ffca3a")
d.polygon([(400,370),(220,430),(215,380)], fill="#8ac926"); d.polygon([(400,370),(580,310),(585,360)], fill="#8ac926")
d.ellipse([370,340,430,400], fill="#edf2f4")
label(d, "PROPELLER", "#edf2f4", 610, 56)
cards["propeller-card.png"] = im

for n, im in cards.items(): im.save(f"{OUT}/{n}")
names=list(cards); sheet = Image.new("RGB",(4*300+5*24, 3*300+4*24),"white")
for i,n in enumerate(names): sheet.paste(cards[n].resize((300,300)),(24+(i%4)*324, 24+(i//4)*324))
sheet.save(f"{OUT}/../../docs/cards-preview.png")
print("ok")
