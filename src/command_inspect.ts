import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  if (args.length === 1) {
    if (state.caughtPokemon.hasOwnProperty(args[0])) {
        const pokemon = state.caughtPokemon[args[0]];
        console.log(`Height: ${pokemon.height}\nWeight: ${pokemon.weight}\n`);
        if (pokemon.abilities.length > 0) {
            console.log("Abilities: \n");
            for (let i = 0; i < pokemon.abilities.length; i++) {
                const ability = pokemon.abilities[i];
                console.log(`\t - Slot ${ability.slot}:\n\t\tName: ${ability.ability.name}\n\t\tIs hidden: ${ability.is_hidden}\n`);
            }
        }
        if (pokemon.held_items.length > 0) {
            console.log("Holding items: \n");
            for (let i = 0; i < pokemon.held_items.length; i++) {
                const item = pokemon.held_items[i];
                console.log(`\t - ${item}\n`);
            }
        }
        if (pokemon.moves.length > 0) {
            console.log("Moves: \n");
            for (let i = 0; i < pokemon.moves.length; i++) {
                const move = pokemon.moves[i];
                console.log(`\t - Name: ${move.move.name}\n`);
            }
        }
        if (pokemon.stats.length > 0) {
            console.log("Stats: \n");
            for (let i = 0; i < pokemon.stats.length; i++) {
                const stat = pokemon.stats[i];
                console.log(`\t - ${stat.stat.name}:\n\t\t - Base Stat: ${stat.base_stat}\n\t\t - Effort: ${stat.effort}\n`);
            }
        }
        if (pokemon.types.length > 0) {
            console.log("Types: \n");
            for (let i = 0; i < pokemon.types.length; i++) {
                const type = pokemon.types[i];
                console.log(`\t - Slot ${type.slot}:\n\t\t - ${type.type.name}`);
            }
        }
    } else {
        console.log(`You haven't caught the pokemon ${args[0]} yet`);
        return;
    }
  } else {
    throw new Error("Inspect takes a single argument, the pokemon you want to inspect.");
  }
}