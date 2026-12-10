/* Indexes content/works/*.json into content/works-index.json.
   Runs automatically before `next dev` and `next build`. */
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "works");
const out = path.join(process.cwd(), "content", "works-index.json");

const files = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => f.endsWith(".json"))
  : [];

const works = files
  .map((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    return { id: file.replace(/\.json$/, ""), ...data };
  })
  .sort(
    (a, b) =>
      (a.publishedAt || "").localeCompare(b.publishedAt || "") ||
      a.title.localeCompare(b.title)
  );

fs.writeFileSync(out, JSON.stringify(works, null, 2) + "\n");
console.log(`[works] ${works.length} pieces indexed`);
