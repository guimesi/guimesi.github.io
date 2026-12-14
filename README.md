# Guilherme Oliveira
[Portfolio](https://guimesi.github.io/) · [English](https://guimesi.github.io/en.html)

This static site contains a bilingual professional profile, six interactive machine learning demos and [Shortcut Hunter](https://guimesi.github.io/lab/shortcut-hunter/index.html?lang=en), an interactive study of model generalization on Brazilian Portuguese news.

Run `python -m http.server 8080 --bind 127.0.0.1` at the repository root. The demos run in the browser. Each technical note links to a dedicated repository with code and tests.

## Research

Shortcut Hunter uses archived [research tables](https://github.com/guimesi/fake-news-ptbr-generalization/tree/96774e844dd2b11033e9a1959d315328c2cf996c/outputs/freeze/banca_2026-09) and links each visualization to the exact CSVs used. The [ENIAC paper](https://doi.org/10.5753/eniac.2026.30035) covers part of this work. Run `node lab/shortcut-hunter/test.mjs` to check the embedded measurements and the aggregate Jaccard comparisons.

## Credits

Font and SQLite license files accompany the corresponding assets. See [Aftertaste data sources and conditions](lab/aftertaste/NOTICE.txt) for attribution and terms. No user-level MovieLens data are included.
