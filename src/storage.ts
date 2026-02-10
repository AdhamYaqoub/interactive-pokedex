import * as fs from "fs";
import * as path from "path";

const filePath = path.join(process.cwd(), "pokedex.json");

export function loadPokedex(): Record<string, any> {
  try {
    if (!fs.existsSync(filePath)) {
      return {};
    }

    const data = fs.readFileSync(filePath, "utf-8");
    if (!data) return {};
    return JSON.parse(data);
  } catch {
    return {};
  }
}

export function savePokedex(pokedex: Record<string, any>): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(pokedex, null, 2));
  } catch {
    console.log("Error saving pokedex");
  }
}
