# CV source

Source for the two CVs linked from the portfolio:

| Template | Output |
| --- | --- |
| `cv-uiux.tpl.html` | `Yousef_Hakeem_CV.pdf` (UI/UX) |
| `cv-it.tpl.html` | `Yousef_Hakeem_CV_IT.pdf` (IT) |

Edit the template, then run `python3 cv-src/build.py` from the repo root. It renders both PDFs with Chromium and prints whether each still fits on one page. Then bump the `?v=` on the CV links in `shared/data.js` so visitors get the new file.

- `fonts/`: static Readex Pro instances (300/400/500/600), made from `fonts/readex-pro-latin-wght-normal.woff2` with the fontTools instancer, so the PDF text stays selectable for ATS.
- `qr.svg`: QR code to the portfolio (segno, error level M), inserted at `{{QR}}`.
- Colours: green headings `#0b7a5c`, purple links `#4b3bd6`. Project names have no links; only phone, email, LinkedIn and portfolio are clickable.
