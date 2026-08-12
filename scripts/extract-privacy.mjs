import fs from "fs";

let t = fs.readFileSync("privacy.html", "utf8");
t = t
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, "\n");
t = t
  .replace(/&nbsp;/g, " ")
  .replace(/&quot;/g, '"')
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

const lines = t
  .split(/\n/)
  .map((l) => l.trim())
  .filter((l) => l.length > 20);

fs.mkdirSync("content", { recursive: true });
fs.writeFileSync("content/privacy-source.txt", lines.slice(0, 250).join("\n"), "utf8");
console.log(lines.slice(0, 60).join("\n"));
