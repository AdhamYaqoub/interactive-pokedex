import type { State } from "../state.js";

export async function commandMapb(state: State): Promise<void> {
  try {
    if (!state.prevLocationsURL) {
      console.log("You're on the first page");
      return;
    }

    const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    data.results.forEach((loc) => console.log(loc.name));
    state.nextLocationsURL = data.next || undefined;
    state.prevLocationsURL = data.previous || undefined;
  } catch (err) {
    console.log("Error fetching previous locations:", err);
  }
}
