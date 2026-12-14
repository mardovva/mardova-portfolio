import fs from "node:fs";
import path from "node:path";

/**
 * Logos of the tools and platforms listed under "Skills & Languages".
 *
 * Every file in public/images/logos is picked up by its name: the name of a skill
 * (the part before any "(") becomes a file name by lowercasing it and replacing
 * "++" with "pp" and every other run of non-letters/digits with "-". So
 * "C++" -> cpp.svg, "Next.js" -> next-js.svg, "draw.io" -> draw-io.svg. Drop a
 * new .svg/.png/.webp file there and the logo shows up next to that name on the
 * next build; a skill without a file simply shows its name.
 */
const LOGO_DIR = path.join(process.cwd(), "public", "images", "logos");
const EXTENSIONS = new Set([".svg", ".png", ".webp", ".jpg", ".jpeg"]);

const files = new Map<string, string>();
if (fs.existsSync(LOGO_DIR)) {
  for (const file of fs.readdirSync(LOGO_DIR)) {
    const { name, ext } = path.parse(file);
    if (EXTENSIONS.has(ext.toLowerCase())) files.set(name.toLowerCase(), file);
  }
}

export function logoSlug(skill: string): string {
  return skill
    .split("(")[0]
    .toLowerCase()
    .replace(/\+\+/g, "pp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Public URL of the logo for a skill, or undefined when there is none. */
export function logoFor(skill: string): string | undefined {
  const file = files.get(logoSlug(skill));
  return file ? `/images/logos/${file}` : undefined;
}

/** Splits "A, B (x, y), C" into ["A", "B (x, y)", "C"]: commas inside brackets stay. */
export function splitSkills(list: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of list) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (char === "," && depth === 0) {
      items.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  if (current.trim()) items.push(current.trim());
  return items;
}
