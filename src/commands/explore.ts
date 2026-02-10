import type { State } from "../state.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a location area name");
    return;
  }

  const areaName = args.join("-"); 
  console.log(`Exploring ${areaName}...`);

  try {
    const data = await state.pokeapi.fetchLocationArea(areaName);

    if (!data.pokemon_encounters || data.pokemon_encounters.length === 0) {
      console.log("No Pokemon found in this area");
      return;
    }

    console.log("Found Pokemon:");
    data.pokemon_encounters.forEach((p) => {
      console.log(` - ${p.pokemon.name}`);
    });
  } catch (err) {
    console.log("Error exploring location:", err);
  }
}
