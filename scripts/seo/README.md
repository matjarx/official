# SEO sheet

`seo-data/internal-links.csv` and `seo-data/metadata-all-pages.csv` are the source of truth; the v5 workbook is retired.

They're committed in this repo, hand-edited directly (not regenerated from a workbook), and read by:

- `gen-body-links.py` → `internal-links.csv` → `src/lib/generated/body-links.json`
- `gen-seo-migration.py` → `metadata-all-pages.csv` (plus a fresh Supabase export, not committed) → `src/lib/generated/seo-map.json` and a one-off migration under `/seo-data`

`export-sheet.py` still exports the workbook's other tabs (redirects, pillars, CRO notes, page/content plans) -- those aren't part of this change and still come from whatever workbook holds them.

After editing either CSV, regenerate and diff-check before committing:

```
python3 -I scripts/seo/gen-body-links.py
python3 -I scripts/seo/gen-seo-migration.py seo-data/metadata-all-pages.csv /seo-data/supabase-export /seo-data
git diff src/lib/generated/body-links.json src/lib/generated/seo-map.json
```
