"""Build both CVs: python3 cv-src/build.py  ->  writes Yousef_Hakeem_CV.pdf and Yousef_Hakeem_CV_IT.pdf in the repo root.
Needs Node + Playwright (Chromium). After building, bump ?v= for the CV links in shared/data.js."""
import re, subprocess, pathlib
here = pathlib.Path(__file__).resolve().parent
root = here.parent
qr = (here / 'qr.svg').read_text()
qr = re.sub(r'width="(\d+)" height="(\d+)"', r'viewBox="0 0 \1 \2" shape-rendering="crispEdges"', qr, count=1)
for tpl, pdf in (('cv-uiux.tpl.html', 'Yousef_Hakeem_CV.pdf'), ('cv-it.tpl.html', 'Yousef_Hakeem_CV_IT.pdf')):
    out = here / tpl.replace('.tpl', '')
    out.write_text((here / tpl).read_text().replace('{{QR}}', qr))
    subprocess.run(['node', str(here / 'render.js'), str(out), str(root / pdf)], check=True)
    out.unlink()
