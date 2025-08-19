import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
  if (typeof pokemonName !== "string") {
    throw new Error("Location name must be a string");
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.api.fetchPokemon(pokemonName);

  if (!pokemon) {
    throw new Error(`Pokemon ${pokemonName} not found`);
  }

  const chance = Math.random(); // (Math.random() * 2) / pokemon.base_experience;
  if (chance > 0.5) {
    console.log(`${pokemonName} was caught!`);
    console.log("You can now inspect it with the inspect command.");
    state.pokedex[pokemonName] = pokemon;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
