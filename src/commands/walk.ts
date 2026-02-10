import type { State } from "../state.js";

export async function commandWalk(state: State) {
  try {
    const areas = state.nextLocationsURL
      ? await state.pokeapi.fetchLocations(state.nextLocationsURL)
      : await state.pokeapi.fetchLocations();

    if (!areas.results.length) {
      console.log("No location areas available to walk.");
      return;
    }

    const area = areas.results[Math.floor(Math.random() * areas.results.length)];

    const data = await state.pokeapi.fetchLocationArea(area.name);

    if (!data.pokemon_encounters || data.pokemon_encounters.length === 0) {
      console.log("You walked around but found no wild Pokemon...");
      return;
    }

    const encounter = data.pokemon_encounters[Math.floor(Math.random() * data.pokemon_encounters.length)];
    const wildPokemon = encounter.pokemon.name;

    console.log(`A wild ${wildPokemon} appeared!`);
    console.log(`Try to catch it using: catch ${wildPokemon}`);
  } catch (err) {
    console.log("Error while walking:", err);
  }
}
