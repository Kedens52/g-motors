import fs from "fs";

async function get(url) {
  const res = await fetch(url);
  const html = await res.text();
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, "\n");
  const lines = text
    .split(/\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 1 && l.length < 160);
  return { status: res.status, lines: lines.slice(0, 80), html };
}

const ids = [
  "0100000064afc99ece0ff224",
  "0100000064afc99ece0ff3ce",
  "0100000064afc99ece0ff3cd",
  "0100000064afc99ece0ff3cb",
  "0100000064afc99ece0ff3ca",
  "0100000064afc99ece0ff3c9",
  "0100000064afc99ece0ff3c8",
  "0100000064afc99ece0ff3c7",
  "0100000064afc99ece0ff3c6",
  "0100000064afc99ece0ff3c5",
  "0100000064afc99ece0ff3c4",
  "0100000064afc99ece0ff3c3",
];

const out = [];
for (const id of ids) {
  const url = `https://gmotorszap.ru/autopart-product/${id}/`;
  const { status, lines, html } = await get(url);
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || "";
  const price = (lines.find((l) => /\d[\d\s]*₽/.test(l)) || "").replace(/\s/g, "");
  const img =
    (html.match(/https:\/\/[^"']+productphoto[^"']+\.(?:jpg|jpeg|png|webp)/i) ||
      [])[0] || "";
  out.push({ id, status, title, price, sample: lines.filter((l) => !l.includes("соцсет")).slice(8, 45), img });
  console.log(id, status, title.slice(0, 80), price);
}

fs.writeFileSync("content/shop-products-raw.json", JSON.stringify(out, null, 2), "utf8");
console.log("saved", out.length);
