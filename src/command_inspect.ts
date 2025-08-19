import type { State } from "./state.js";

export async function commandInspect(state: State, pokemonName: string) {
  if (typeof pokemonName !== "string") {
    throw new Error("Location name must be a string");
  }

  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    console.log(
      `You have not caught ${pokemonName} yet. Try using the catch command.`
    );
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  - ${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const type of pokemon.types) {
    console.log(`  - ${type.type.name}`);
  }
}
