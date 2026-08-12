import fs from "fs";
import path from "path";

const raw = "public/images/raw";
const out = "public/images";

const map = {
  // brand
  "47222715.png": "logo.png",

  // hero / service atmosphere
  "47284763.jpg": "hero-bay.jpg",
  "47226545.jpg": "hero-m4.jpg",
  "47285179.jpg": "interior-detail.jpg",
  "47246711.jpg": "bodywork-detail.jpg",

  // likely gallery / works
  "47227401.jpg": "gallery-01.jpg",
  "47227405.jpg": "gallery-02.jpg",
  "47227407.jpg": "gallery-03.jpg",
  "47227409.jpg": "gallery-04.jpg",
  "47227411.jpg": "gallery-05.jpg",
  "47227413.jpg": "gallery-06.jpg",
  "47227415.jpg": "gallery-07.jpg",
  "47227417.jpg": "gallery-08.jpg",
  "47227419.jpg": "gallery-09.jpg",
  "47227421.jpg": "gallery-10.jpg",
  "47227551.jpg": "gallery-11.jpg",
  "47232533.jpg": "gallery-12.jpg",
  "47232583.jpg": "gallery-13.jpg",

  "47246715.jpg": "works-01.jpg",
  "47246725.jpg": "works-02.jpg",
  "47246727.jpg": "works-03.jpg",
  "47246729.jpg": "works-04.jpg",
  "47246735.jpg": "works-05.jpg",
  "47246753.jpg": "works-06.jpg",
  "47246793.jpg": "works-07.jpg",
  "47246795.jpg": "works-08.jpg",
  "47246801.jpg": "works-09.jpg",
  "47246803.jpg": "works-10.jpg",
  "47246805.jpg": "works-11.jpg",
  "47246807.jpg": "works-12.jpg",
  "47246811.jpg": "works-13.jpg",
  "47246813.jpg": "works-14.jpg",
  "47246815.jpg": "works-15.jpg",
  "47246817.jpg": "works-16.jpg",
  "47246819.jpg": "works-17.jpg",
  "47246821.jpg": "works-18.jpg",
  "47246823.jpg": "works-19.jpg",
  "47246825.jpg": "works-20.jpg",
  "47246827.jpg": "works-21.jpg",
  "47246829.jpg": "works-22.jpg",
  "47246831.jpg": "works-23.jpg",
  "47246833.jpg": "works-24.jpg",
  "47246837.jpg": "works-25.jpg",
  "47246839.jpg": "works-26.jpg",
  "47246841.jpg": "works-27.jpg",
  "47246843.jpg": "works-28.jpg",
  "47246847.jpg": "works-29.jpg",
  "47246849.jpg": "works-30.jpg",
  "47246851.jpg": "works-31.jpg",
  "47246853.jpg": "works-32.jpg",
  "47246855.jpg": "works-33.jpg",
  "47246857.jpg": "works-34.jpg",
  "47246859.jpg": "works-35.jpg",
  "47246861.jpg": "works-36.jpg",
  "47246863.jpg": "works-37.jpg",
  "47246867.jpg": "works-38.jpg",
  "47246869.jpg": "works-39.jpg",
  "47246871.jpg": "works-40.jpg",
  "47246873.jpg": "works-41.jpg",
  "47246875.jpg": "works-42.jpg",
  "47246877.jpg": "works-43.jpg",

  "47285273.jpg": "service-01.jpg",
  "47285613.jpg": "service-02.jpg",
  "47285699.jpg": "service-03.jpg",
  "47286105.jpg": "service-04.jpg",
  "47286155.jpg": "service-05.jpg",
  "47286441.jpg": "service-06.jpg",

  "47261599.jpg": "location-01.jpg",
  "47261601.jpg": "location-02.jpg",
  "47261603.jpg": "location-03.jpg",
  "47261605.jpg": "location-04.jpg",
  "47261607.jpg": "location-05.jpg",
  "47261609.jpg": "location-06.jpg",
  "47261611.jpg": "location-07.jpg",
  "47261779.jpg": "location-08.jpg",
  "47261797.jpg": "location-09.jpg",

  "49628365.jpg": "promo-01.jpg",
  "49628533.jpg": "promo-02.jpg",
  "49628535.jpg": "promo-03.jpg",
  "49628537.jpg": "promo-04.jpg",
  "49628539.jpg": "promo-05.jpg",
  "49628541.jpg": "promo-06.jpg",
  "49628543.jpg": "promo-07.jpg",

  // icons/partners/cert likely png
  "47227509.png": "icon-set-01.png",
  "47230795.png": "partner-01.png",
  "47231509.png": "partner-02.png",
  "47232505.png": "partner-03.png",
  "47261373.png": "cert-bmw.png",
  "47263147.png": "badge-01.png",
  "47263149.png": "badge-02.png",
  "47263157.png": "badge-03.png",
  "47264189.png": "badge-04.png",
  "47264509.png": "badge-05.png",
  "47264647.png": "badge-06.png",
  "47264663.png": "badge-07.png",
  "47264711.png": "badge-08.png",
};

fs.mkdirSync(path.join(out, "gallery"), { recursive: true });
fs.mkdirSync(path.join(out, "works"), { recursive: true });
fs.mkdirSync(path.join(out, "services"), { recursive: true });
fs.mkdirSync(path.join(out, "locations"), { recursive: true });
fs.mkdirSync(path.join(out, "brand"), { recursive: true });

let copied = 0;
for (const [src, dest] of Object.entries(map)) {
  const from = path.join(raw, src);
  if (!fs.existsSync(from)) continue;
  let targetDir = out;
  if (dest.startsWith("gallery-")) targetDir = path.join(out, "gallery");
  else if (dest.startsWith("works-")) targetDir = path.join(out, "works");
  else if (dest.startsWith("service-") || dest.startsWith("hero-") || dest.startsWith("body") || dest.startsWith("interior") || dest.startsWith("promo-"))
    targetDir = path.join(out, "services");
  else if (dest.startsWith("location-")) targetDir = path.join(out, "locations");
  else if (dest.startsWith("logo") || dest.startsWith("cert") || dest.startsWith("partner") || dest.startsWith("badge") || dest.startsWith("icon"))
    targetDir = path.join(out, "brand");

  fs.copyFileSync(from, path.join(targetDir, dest));
  copied++;
}
console.log("Copied", copied);
