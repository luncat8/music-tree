# Music Tree

Open `index.html` in a current browser. No installation, build step, or network connection is needed.

For a local server, run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

Run the catalog and player checks with `node --test experiments/*.test.cjs`.

Write generator prompt packs with `node tools/export-generation-prompts.cjs --model unified`
and collect takes with `node tools/build-generated-index.cjs --src <generator output/music-tree>`;
the Generated tab in each genre file plays them.
