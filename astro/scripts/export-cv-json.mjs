/* Export the typed CV data as JSON for the Netlify "Ask my CV" server,
   which cannot import TypeScript. Run before build (wired as prebuild). */
import { writeFile } from "node:fs/promises";
import { cv } from "../src/data/cv.ts";

await writeFile("src/data/cv.generated.json", JSON.stringify(cv, null, 2) + "\n");
console.log("Wrote src/data/cv.generated.json");
