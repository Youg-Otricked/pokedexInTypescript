import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 1) {
    const location = await state.pokeAPI.fetchLocation(args[0]);
    for (const encounter of location.pokemon_encounters) {
      console.log(" - " + encounter.pokemon.name);
    }
  } else {
    throw new Error("Explore takes a single argument, location");
  }
}