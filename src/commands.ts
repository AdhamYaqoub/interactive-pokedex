import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./commands/map.js";
import { commandMapb } from "./commands/mapb.js";
import { commandExplore } from "./commands/explore.js";
import { commandCatch } from "./commands/catch.js";
import type { CLICommand } from "./state.js";
import { commandInspect } from "./commands/inspect.js";
import { commandPokedex } from "./commands/pokedex.js";
import { commandWalk } from "./commands/walk.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: { name: "help", description: "Displays a help message", callback: commandHelp },
    exit: { name: "exit", description: "Exit the Pokedex", callback: commandExit },
    map: { name: "map", description: "Display next 20 location areas", callback: commandMap },
    mapb: { name: "mapb", description: "Display previous 20 location areas", callback: commandMapb },
    explore: { name: "explore", description: "Explore a location area", callback: commandExplore },
    catch: { name: "catch", description: "Catch a Pokemon", callback: commandCatch },
    inspect: { name: "inspect", description: "Inspect a caught Pokemon", callback: commandInspect },
    pokedex: { name: "pokedex", description: "Show all caught Pokemon", callback: commandPokedex }, // ← جديد
    walk: { name: "walk", description: "Encounter a wild Pokemon", callback: commandWalk },
  };
}
