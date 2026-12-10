/* Server-side access to Lili's writing.
   Each piece lives as its own JSON file in content/works/ and is indexed
   into content/works-index.json by scripts/build-works.mjs (runs before
   dev and build). New pieces arrive via the private /admin desk. */
import worksIndex from "../content/works-index.json";

export function getAllWorks() {
  return worksIndex;
}

export function getWorkById(id) {
  return worksIndex.find((w) => w.id === id) || null;
}
