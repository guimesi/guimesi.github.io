# Orbit

A local retrieval-augmented QA demonstration using fictional mission bulletins. Serve this directory over HTTP with `python -m http.server 8080 --bind 127.0.0.1`. Add ?lang=en for English. Run all scripts from this directory with Node.js 22 or newer. No keys, services or third-party packages are required.

- `node train.mjs rebuilt.json` trains bilingual word embeddings with a small supervised topic classifier. Embeddings come from 92 texts including synthetic paraphrases, titles and bulletins. The 14 bilingual evaluation cases are authored separately, within the same narrow domain.
- `node test.mjs` checks the default results and source grounding across both languages, three retrieval methods, five K values and two revision policies.
- `corpus.mjs` contains records, fill-in sentence plans and reference cases. `engine.mjs` implements lexical search (BM25), cosine search with 24-dimensional pooled embeddings and reciprocal rank fusion (constant 12). It splits compound questions, interleaves ranks and limits the context to K unique records. Vector and hybrid modes apply a minimum similarity of 0.39. Only the highest supported passage per subquery can be cited.
- The final question-answering step uses deterministic data-to-text generation, with slot validation and rules for unsupported attributes. It can misinterpret novel vocabulary or ambiguous requests. Scores describe this small fixture only and are not estimates of real-world QA performance.
