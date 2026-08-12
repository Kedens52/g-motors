import fs from "fs";

const h = fs.readFileSync("nuxt-main.js", "utf8");
const apis = [
  ...h.matchAll(
    /["'`](\/[a-zA-Z0-9_\-\/\{\}.]+(?:api|goods|product|catalog|search|autopart|donor|part)[a-zA-Z0-9_\-\/\{\}.]*)["'`]/g
  ),
].map((m) => m[1]);
console.log("paths\n" + [...new Set(apis)].slice(0, 100).join("\n"));

const urls = [...h.matchAll(/https?:\/\/[^"'`\s]+/g)].map((m) => m[0]);
console.log("\nhttp\n" + [...new Set(urls)].slice(0, 50).join("\n"));

const keys = [...h.matchAll(/["']([a-zA-Z]+(?:Product|Goods|Donor|Part|Catalog|Search)[a-zA-Z]*)["']/g)].map(
  (m) => m[1]
);
console.log("\nkeys\n" + [...new Set(keys)].slice(0, 50).join("\n"));
