# -*- coding: utf-8 -*-
"""Сборка SDXL-рендера (media/so2x/so2x_0NN_sdxl.png) в C:\p\so2\img\<name>.jpg (PNG->JPEG).
idx->имя как в promt.txt/so2x: 1 akr..16 gloves, 17-23 кейсы/free. Бэкап shedevrum: img/bak_shedevrum."""
import os, glob, shutil

SRC = r"C:\p\zavod\media\so2x"
DST = r"C:\p\so2\img"
IDX2NAME = {1: "akr", 2: "m16", 3: "m4", 4: "p90", 5: "fabm", 6: "mp5", 7: "sm1014",
            8: "usp", 9: "deagle", 10: "awm", 11: "kerambit", 12: "babochka", 13: "shtyk",
            14: "tanto", 15: "kukri", 16: "gloves", 17: "s1a", 18: "s1b", 19: "s2a", 20: "s2b",
            21: "s3a", 22: "s3b", 23: "free"}

os.makedirs(DST, exist_ok=True)
done, missing, fallback = [], [], []
try:
    from PIL import Image
    pil = True
except Exception:
    pil = False


def to_jpg(src_png, dst_jpg):
    if pil:
        im = Image.open(src_png).convert("RGB")
        im.save(dst_jpg, "JPEG", quality=82, optimize=True)
        return True
    shutil.copyfile(src_png, dst_jpg)  # png-байты в .jpg (браузер смоук по содержимому)
    return pil


for idx, name in IDX2NAME.items():
    pat = os.path.join(SRC, f"so2x_{idx:03d}_sdxl.png")
    files = sorted(glob.glob(pat))
    if not files:
        missing.append((idx, name)); continue
    dst = os.path.join(DST, f"{name}.jpg")
    ok = to_jpg(files[-1], dst)
    done.append((idx, name, os.path.getsize(dst), "jpeg" if ok else "png-bytes"))

print(f"SDXL собрано: {len(done)}/23 (PIL jpeg={pil})")
for i, n, s, t in done:
    print(f"  {i:>2} -> {n}.jpg ({s} bytes, {t})")
if missing:
    print("НЕТ SDXL-кадра (остался shedevrum-файл):")
    for i, n in missing:
        print(f"  {i:>2} -> {n}.jpg")
print("итого img/*.jpg:", len([f for f in os.listdir(DST) if f.endswith(".jpg")]))