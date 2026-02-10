# Interactive Pokedex CLI

A fully functional interactive Pokedex built in TypeScript. This project simulates a Pokemon game experience in your terminal, allowing you to explore locations, catch Pokemon, inspect them, manage your Pokedex, and encounter wild Pokemon. It features caching for faster API calls using the PokeAPI.

## Features

- Core REPL CLI with commands: help, exit, map, mapb, explore, catch, inspect, pokedex, walk.  
- Caching layer for API calls (locations, Pokemon) to speed up repeated requests.  
- In-memory Pokedex to track caught Pokemon.  
- Explore location areas to see all Pokemon available.  
- Catch Pokemon using `catch <pokemon>`. Chance depends on base experience.  
- Inspect caught Pokemon to view detailed info (height, weight, stats, types).  
- Random wild Pokemon encounters with `walk`.  
- Multi-word location area support (e.g., `pastoria-city-area`).  
- Future extensibility for battles, leveling, evolution, persistence, and advanced Pokeballs.

## Installation

1. Clone the repository:  
```bash
git clone https://github.com/AdhamYaqoub/interactive-pokedex.git
cd interactive-pokedex
Install dependencies:

npm install
Build the project:

npm run build
Start the CLI:

npm run dev
Optional: Log REPL output to a file:

npm run dev | tee repl.log
Commands
help - Displays all available commands.

exit - Exits the Pokedex CLI.

map - Shows the next 20 location areas.

mapb - Shows the previous 20 location areas.

explore <location-area> - Lists all Pokemon in a specific location.

catch <pokemon> - Throws a Pokeball to attempt to catch a Pokemon.

inspect <pokemon> - Shows detailed info of a Pokemon you've caught.

pokedex - Lists all Pokemon you have caught.

walk - Triggers a random wild Pokemon encounter.

Usage Example
Pokedex > help
Pokedex > map
Pokedex > mapb
Pokedex > explore pastoria-city-area
Exploring pastoria-city-area...
Found Pokemon:
 - tentacool
 - tentacruel
 - magikarp
 - gyarados
 - remoraid
 - octillery
 - wingull
 - pelipper
 - shellos
 - gastrodon
Pokedex > catch pikachu
Throwing a Pokeball at pikachu...
pikachu was caught!
Pokedex > inspect pikachu
Name: pikachu
Height: 4
Weight: 60
Stats:
  - hp: 35
  - attack: 55
  - defense: 40
  - special-attack: 50
  - special-defense: 50
  - speed: 90
Types:
  - electric
Pokedex > pokedex
Your Pokedex:
 - pikachu
Pokedex > walk
A wild squirtle appeared!
Try to catch it using: catch squirtle
Pokedex > exit
Closing the Pokedex... Goodbye!
Project Structure
src/main.ts - Entry point, initializes state and starts REPL.

src/repl.ts - Handles REPL loop, input parsing, and command execution.

src/state.ts - CLI state, commands, and in-memory Pokedex structure.

src/pokeapi.ts - PokeAPI wrapper with caching: fetchLocations, fetchLocationArea, fetchPokemon.

src/pokecache.ts - Cache implementation for faster repeated requests.

src/commands/ - Folder containing all command modules (map.ts, mapb.ts, explore.ts, catch.ts, inspect.ts, walk.ts, pokedex.ts).

src/storage.ts - Optional module to persist the Pokedex to disk.

Testing
Manual testing steps:

npm run dev | tee repl.log

Test commands: explore <area>, catch <pokemon>, inspect <pokemon>, pokedex, walk, exit.

Ensure output matches expected behavior (see usage example above).
