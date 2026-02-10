import type { State } from "../state.js";
import { savePokedex } from "../storage.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const name = args[0];
  if (!name) {
    console.log("Please provide a Pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${name}...`); 

  try {
    const pokemon = await state.pokeapi.fetchPokemon(name);
    const chance = Math.max(0.1, 1 - pokemon.base_experience / 500);
    const roll = Math.random();

    if (roll <= chance) {
     state.pokedex[pokemon.name] = pokemon;
savePokedex(state.pokedex);

console.log(`${pokemon.name} was caught!`);
console.log("You may now inspect it with the inspect command.");

      await savePokedex(state.pokedex);

    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch (err) {
    console.log("Error catching Pokemon:", err);
  }
}
