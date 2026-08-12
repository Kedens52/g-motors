import fs from "fs";

function extract(file) {
  if (!fs.existsSync(file)) {
    console.log("missing", file);
    return;
  }
  const h = fs.readFileSync(file, "utf8");
  console.log("\n====", file, h.length);
  const t = h.match(/<title>([^<]+)<\/title>/);
  console.log("title", t && t[1]);

  const nuxt = h.match(/window\.__NUXT__\s*=([\s\S]*?);<\/script>/);
  if (nuxt) {
    fs.writeFileSync(file + ".nuxt.txt", nuxt[1].slice(0, 50000));
    console.log("NUXT saved", nuxt[1].length);
  }

  const payload = h.match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (payload) {
    fs.writeFileSync(file + ".data.json", payload[1].slice(0, 100000));
    console.log("NUXT_DATA saved", payload[1].length);
  }

  const text = h
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, "\n");
  const lines = text
    .split(/\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 2 && l.length < 140)
    .slice(0, 50);
  console.log(lines.join("\n"));
}

[
  "shop-bmw.html",
  "shop-product.html",
  "shop-donors.html",
  "shop-delivery.html",
  "shop-return.html",
].forEach(extract);
