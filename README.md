# Guilherme Oliveira
[Portfolio (English)](https://guimesi.github.io/) · [Português](https://guimesi.github.io/pt.html)

The bilingual portfolio presents eight interactive AI experiments and [Aftertaste](https://guimesi.github.io/lab/aftertaste/en.html), a film recommender. [Shortcut Hunter](https://guimesi.github.io/lab/shortcut-hunter/en.html) connects the series with my research on generalization in Brazilian Portuguese news.

Run `python -m http.server 8080 --bind 127.0.0.1` at the repository root. The demos run in the browser.

## Sharing and localization

The portfolio has an English index.html (canonical homepage), a Portuguese pt.html, and a legacy en.html alias identical to index.html. Each demo retains its Portuguese index.html and English en.html. Keep localized entry points in sync. The hero sculpture supports drag, touch, keyboard rotation, zoom and reset; pause and reduced-motion preference remain supported. They share the application code and a 1200 × 630 JPEG in `assets/share/`. The title, description, alternative text and canonical URL are present in the HTML before any scripts run. The navigation also accepts older links with a language parameter.

When adding pages, update sitemap.xml and the reciprocal language links. Use responsive WebP thumbnails on the portfolio and keep the full artwork in the demos. Run `node share.test.mjs` at the root to check the public metadata, images, asset paths and thumbnail size limits.

## Research

Shortcut Hunter uses archived [research tables](https://github.com/guimesi/fake-news-ptbr-generalization/tree/96774e844dd2b11033e9a1959d315328c2cf996c/outputs/freeze/banca_2026-09) and links each visualization to the exact CSVs used. The [ENIAC paper](https://doi.org/10.5753/eniac.2026.30035) covers part of this work. Run `node lab/shortcut-hunter/test.mjs` to check the embedded measurements and the aggregate Jaccard comparisons.

## Credits

Font and SQLite license files accompany the corresponding assets. See [Aftertaste data sources and conditions](lab/aftertaste/NOTICE.txt) for attribution and terms. No user-level MovieLens data are included.
