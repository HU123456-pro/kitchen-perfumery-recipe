// A beginner kitchen-table perfume inspired by public notes only.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Inspired-by (not the original) 30g blend: top blackcurrant 1.2g, pear 1.8g; heart iris 2.4g, jasmine 2.1g, orange blossom 1.5g; base praline 3.0g, vanilla 3.6g, patchouli 1.2g, tonka bean 1.8g; perfumer's alcohol 11.4g. Weigh into a clean dark amber bottle, swirl 30 seconds, cap, rest dark/cool 14 days, swirling daily; strain if cloudy, bottle, rest 3 more days. Patch test: dab a drop inside the elbow, wait 24 hours, and do not wear it if redness or itching appears.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
