import fs from "fs";

const h = fs.readFileSync("shop-home.html", "utf8");
console.log("size", h.length);

const links = [...h.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
const uniq = [...new Set(links)].filter(
  (u) => !u.startsWith("#") && !u.startsWith("javascript")
);
console.log("LINKS\n" + uniq.slice(0, 100).join("\n"));

const apis = [
  ...h.matchAll(
    /https?:\/\/[^"'\\\s]+(?:api|bazon|ajax|catalog|product|goods)[^"'\\\s]*/gi
  ),
].map((m) => m[0]);
console.log("APIS\n" + [...new Set(apis)].slice(0, 50).join("\n"));

const scripts = [...h.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
console.log("SCRIPTS\n" + [...new Set(scripts)].slice(0, 40).join("\n"));

const configs = [...h.matchAll(/window\.[A-Za-z0-9_]+\\s*=\\s*\{[\s\S]{0,500}/g)];
console.log("window assigns", configs.length);

// look for JSON blobs
const jsonish = [...h.matchAll(/\{"[a-zA-Z]+":[^}]{20,200}\}/g)].slice(0, 20);
console.log("json samples", jsonish.map((m) => m[0].slice(0, 120)));
