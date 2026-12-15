import os
import re
import json

PDF_DIR = "pdfs"
BN_TO_EN = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")

data = {}
for filename in os.listdir(PDF_DIR):
    if not filename.lower().endswith(".pdf"):
        continue
    en_name = filename.translate(BN_TO_EN)
    match = re.match(r"^\s*1\s*\((\d+)\)", en_name) or re.match(r"^\s*(\d+)", en_name)
    if not match:
        continue
    num = str(int(match.group(1)))
    title = re.sub(r"^\s*[০-৯0-9]+[।.\-)\s]*", "", filename)
    title = re.sub(r"\.pdf$", "", title, flags=re.IGNORECASE).strip()
    data[num] = {
        "file": f"{PDF_DIR}/{filename}",
        "title": title or f"সূরা {num}"
    }

sorted_data = {k: data[k] for k in sorted(data.keys(), key=int)}
with open("surah-pdfs.json", "w", encoding="utf-8") as f:
    json.dump(sorted_data, f, ensure_ascii=False, indent=2)

print(f"সফল! মোট {len(sorted_data)}টি বাংলা PDF ফাইল surah-pdfs.json-এ যুক্ত হয়েছে (রিনেম ছাড়াই)।")
