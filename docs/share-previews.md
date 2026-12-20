# Link preview artwork

Run `python3 scripts/render-share.py` from the repo root with Pillow installed. The artwork copy and local asset paths live in `scripts/share-art.json`. The generated `lib/share-cards.json` maps routes to content-versioned PNGs under `public/share/`. Review the changed cards at thumbnail size before committing them.

Keep published files in `public/share/` when refreshing a card. Preview crawlers can retain the old image URL after the page metadata changes. To roll back a preview, make a new deployment with the previous metadata mapping and keep the published PNGs in that deployment. If an infrastructure rollback restores an older snapshot, redeploy with the published PNGs as soon as possible so cached previews can fetch them again.
