# -*- coding: utf-8 -*-
"""Сборка НЕДОСТАЮЩИХ shedevrum-файлов (promt_missing.txt: 7 оружий, idx 1-7)
в C:\p\so2\img\<name>.jpg. idx->имя: 1 m4, 2 m16, 3 fabm, 4 mp5, 5 usp, 6 deagle, 7 awm.
Запускать ПОСЛЕ завершения generate.py для promt_missing.txt."""
import os, glob, shutil

SRC = r"C:\p\zavod\media\so2s"
DST = r"C:\p\so2\img"

IDX2NAME = {1: "m4", 2: "m16", 3: "fabm", 4: "mp5", 5: "usp", 6: "deagle", 7: "awm"}

os.makedirs(DST, exist_ok=True)
done, missing = [], []
for idx, name in IDX2NAME.items():
    pat = os.path.join(SRC, f"generated_{idx}_*.jpg")
    files = sorted(glob.glob(pat))
    # НЕ трогать уже собранные (akr/p90/... из promt.txt) — только этот батч idx 1-7
    if not files:
        missing.append((idx, name))
        continue
    src = files[-1]
    dst = os.path.join(DST, f"{name}.jpg")
    shutil.copyfile(src, dst)
    done.append((idx, name, os.path.getsize(dst)))

print(f"догенерировано собрано: {len(done)} / {len(IDX2NAME)}")
for idx, name, sz in done:
    print(f"  {idx} -> {name}.jpg  ({sz} bytes)")
if missing:
    print("НЕТ ФАЙЛОВ (осталось svg-откат):")
    for idx, name in missing:
        print(f"  {idx} -> {name}.jpg")
print("итого img/*.jpg:", len([f for f in os.listdir(DST) if f.endswith(".jpg")]))