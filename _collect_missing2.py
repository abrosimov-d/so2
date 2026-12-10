# -*- coding: utf-8 -*-
"""Сборка батча-2 (promt_missing2.txt: 4 предмета, idx 1-4) в C:\p\so2\img\.
idx->имя: 1 m16, 2 fabm, 3 usp, 4 deagle. Новые ts побеждают старые сгенерированные_одинаковые idx."""
import os, glob, shutil

SRC = r"C:\p\zavod\media\so2s"
DST = r"C:\p\so2\img"
IDX2NAME = {1: "m16", 2: "fabm", 3: "usp", 4: "deagle"}

os.makedirs(DST, exist_ok=True)
done, missing = [], []
for idx, name in IDX2NAME.items():
    files = sorted(glob.glob(os.path.join(SRC, f"generated_{idx}_*.jpg")))
    if not files:
        missing.append((idx, name)); continue
    dst = os.path.join(DST, f"{name}.jpg")
    shutil.copyfile(files[-1], dst)
    done.append((idx, name, os.path.getsize(dst)))
print(f"батч-2 собрано: {len(done)}/4")
for i, n, s in done: print(f"  {i} -> {n}.jpg ({s} bytes)")
for i, n in missing: print(f"  НЕТ: {i} -> {n}.jpg (svg-откат)")
print("итого img/*.jpg:", len([f for f in os.listdir(DST) if f.endswith(".jpg")]))