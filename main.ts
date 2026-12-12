// Baccarat Rouge 540: Write the Home Recipe — make.fun entry
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Ruby Amber — an original inspired-by blend (10 ml). From a perfumery supplier buy aroma chemicals/absolutes; use 10% dilutions in DPG unless neat. In glass, base first: 12 drops ambroxan (ambergris), 10 Iso E Super (amberwood), 3 ethyl maltol (sugar cane), 2 fir balsam absolute, 1 Atlas cedarwood, 1 atranol-free oakmoss. Then 6 Hedione, 2 jasmine sambac absolute, 2 Safraleine (saffron; or saffron tincture). Total ~40 drops = 2 ml concentrate. Add 8 ml perfumer's ethanol 96% (190-proof grain alcohol works) = wearable ~20%. Cap, shake 30 sec, macerate 3–4 weeks in a dark cool cupboard, shaking daily the first week; rest 48h after any tweak. Settled when saffron's sharp bite melts into warm, sweet, woody amber; paper-filter only if cloudy. Patch-test inner elbow 24h; if it stings, dilute toward 15% with 3.3 ml more ethanol. Wear 1–2 sprays on neck/wrists, don't rub, let it bloom 20 min. Store upright, dark, away from heat; best within a year.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
