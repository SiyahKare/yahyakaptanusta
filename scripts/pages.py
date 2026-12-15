#!/usr/bin/env python3
"""GitHub Pages için statik sürüm: CRM ve API hariç siteyi out-pages/ klasörüne çıkarır."""
import json, os, re, shutil, subprocess, pathlib

KOK = pathlib.Path(__file__).resolve().parent.parent
TABAN = "/yahyakaptanusta"
ADRES = "https://siyahkare.github.io" + TABAN
# Usta anlaşmaları yapılınca True yap: "anlaşmalı usta" ifadesi ve siteye özel indirim yayınlanır
ANLASMA_VAR = False

gecici = KOK / ".pages-build"
shutil.rmtree(gecici, ignore_errors=True)
shutil.copytree(KOK, gecici, ignore=shutil.ignore_patterns("node_modules", ".next", ".git", ".pages-build", "out-pages"))
os.symlink(KOK / "node_modules", gecici / "node_modules")
for yol in ["app/admin", "app/api"]:
    shutil.rmtree(gecici / yol)
(gecici / "proxy.ts").unlink()
(gecici / "next.config.ts").write_text(
    f'export default {{ output: "export", basePath: "{TABAN}", trailingSlash: true, turbopack: {{ root: {json.dumps(str(KOK))} }} }};\n')

def duzelt(metin):
    if ANLASMA_VAR:
        return metin
    for eski, yeni in [("anlaşmalı ustamızı", "uygun ustayı"), ("anlaşmalı tesisatçımızı", "uygun tesisatçıyı"),
                       ("anlaşmalı çilingirimizi", "uygun çilingiri"), ("anlaşmalı nakliyecimizi", "uygun nakliyeciyi"),
                       ("anlaşmalı boya ustamızı", "uygun boya ustasını"), ("anlaşmalı ustamız", "uygun usta"),
                       ("Önceden anlaştığımız ustalar ve nakliyeciler.", "Talebine göre bulduğumuz ustalar ve nakliyeciler.")]:
        metin = metin.replace(eski, yeni)
    return metin

for f in [gecici / "lib/hizmetler.ts"]:
    f.write_text(duzelt(f.read_text()))

ana = gecici / "public/index.html"
s = duzelt(ana.read_text())
if not ANLASMA_VAR:
    s = re.sub(r'<div class="indirim">.*?</div>', "", s, flags=re.S)
    s = re.sub(r'<details><summary>Siteye özel indirimi.*?</details>\n?', "", s, flags=re.S)
    s = s.replace(',"İndirim kodu: YKU (siteden geliyorum)"', "")
for slug in ["boya", "tesisat", "elektrik", "cilingir", "esya-tasima"]:
    s = s.replace(f'href="/{slug}"', f'href="{TABAN}/{slug}/"')
# sunucu yok: kayıt denemesi yapılmaz
bas, son = s.index(" const dugme="), s.index(' $("sonuc").hidden=false;$("kopya")')
s = s[:bas] + ' document.querySelector("#sonuc .mute").textContent="Henüz gönderilmedi. Aşağıdaki mesajı WhatsApp\'tan bize gönder.";\n' + s[son:]
s = s.replace("Talebimi gönder</button>", "Mesajımı hazırla</button>").replace("Talebin bize düşer.", "Mesajın hazırlanır.")
s = s.replace("<h3>Biz arayalım</h3>", "<h3>Gönder, biz arayalım</h3>").replace("Bilgilerin kayıt altına alınır,", "Mesajı sen gönderirsin; bilgilerin")
s = s.replace("Bilgilerin talebini karşılamak için kaydedilir", "Bilgilerin talebini karşılamak için kullanılır")
s = s.replace("<title>", f'<link rel="canonical" href="{ADRES}/">\n<meta property="og:url" content="{ADRES}/">\n<title>', 1)
ana.write_text(s)

ortam = {**os.environ, "SITE_URL": ADRES, "NEXT_PUBLIC_TABAN": TABAN, "NEXT_PUBLIC_STATIK": "1"}
subprocess.run(["npx", "next", "build"], cwd=gecici, env=ortam, check=True)
cikti = KOK / "out-pages"
shutil.rmtree(cikti, ignore_errors=True)
shutil.move(gecici / "out", cikti)
(cikti / ".nojekyll").touch()
shutil.rmtree(gecici)
print("Hazır:", cikti)
