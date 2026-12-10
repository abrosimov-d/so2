# -*- coding: utf-8 -*-
"""Сборка сгенерированных shedevrum файлов (generated_{idx}_{att}_{ts}.jpg)
в C:\p\so2\img\<name>.jpg по карте idx->имя (порядок строк promt.txt).
Запускать ПОСЛЕ завершения generate.py (когда файлы дописаны)."""
import os, glob, shutil

SRC = r"C:\p\zavod\media\so2s"
DST = r"C:\p\so2\img"

# idx (1-based строка promt.txt) -> целевое имя файла в img/
IDX2NAME = {
    1: "akr", 2: "m4", 3: "m16", 4: "p90", 5: "fabm", 6: "mp5",
    7: "sm1014", 8: "usp", 9: "deagle", 10: "awm", 11: "kerambit",
    12: "babochka", 13: "shtyk", 14: "tanto", 15: "kukri", 16: "gloves",
    17: "s1a", 18: "s1b", 19: "s2a", 20: "s2b", 21: "s3a", 22: "s3b", 23: "free",
}

os.makedirs(DST, exist_ok=True)
done, missing = [], []
for idx, name in IDX2NAME.items():
    pat = os.path.join(SRC, f"generated_{idx}_*.jpg")
    files = sorted(glob.glob(pat))
    if not files:
        missing.append((idx, name))
        continue
    # брать последний по имени (наибольший attempt / новейший ts)
    src = files[-1]
    dst = os.path.join(DST, f"{name}.jpg")
    shutil.copyfile(src, dst)
    done.append((idx, name, os.path.getsize(dst)))

print(f"собрано: {len(done)} / {len(IDX2NAME)}")
for idx, name, sz in done:
    print(f"  {idx:>2} -> {name}.jpg  ({sz} bytes)")
if missing:
    print("НЕТ ФАЙЛОВ (svg-откат):")
    for idx, name in missing:
        print(f"  {idx:>2} -> {name}.jpg")
print("в img/:", len(os.listdir(DST)), "файлов")