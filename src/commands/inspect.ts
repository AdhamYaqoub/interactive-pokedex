import type { State } from "../state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  const name = args[0];
  if (!name) {
    console.log("Please provide a Pokémon name");
    return;
  }

  const pokemon = state.pokedex[name.toLowerCase()];
  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height ?? "unknown"}`);
  console.log(`Weight: ${pokemon.weight ?? "unknown"}`);

  console.log("Stats:");
  if (pokemon.stats) {
    pokemon.stats.forEach((s) => console.log(`  -${s.stat.name}: ${s.base_stat}`));
  } else {
    console.log("  - unknown");
  }

  console.log("Types:");
  if (pokemon.types) {
    pokemon.types.forEach((t) => console.log(`  - ${t.type.name}`));
  } else {
    console.log("  - unknown");
  }
}
