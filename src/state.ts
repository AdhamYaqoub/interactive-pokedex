import readline, { type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { loadPokedex } from "./storage.js";


export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height?: number;
  weight?: number;
  stats?: { stat: { name: string }; base_stat: number }[];
  types?: { type: { name: string } }[];
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};


export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
  pokedex: Record<string, Pokemon>; 
    lastExploredArea?: string; 
};


export async function initState(): Promise<State> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const pokeapi = new PokeAPI();
  const commands = getCommands();
  const pokedex = await loadPokedex();

  return {
    rl,
    commands,
    pokeapi,
    nextLocationsURL: undefined,
    prevLocationsURL: undefined,
    pokedex,
  };
}

