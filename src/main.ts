import { initState } from "./state.js";
import { startREPL } from "./repl.js";
import { loadPokedex } from "./storage.js";

async function main() {
  const state = await initState(); 

  state.pokedex = loadPokedex();

  startREPL(state);
}

main();
