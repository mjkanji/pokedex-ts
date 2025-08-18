import type { State } from "./state.js";

export async function commandExplore(state: State, locationName: string) {
  if (typeof locationName !== "string") {
    throw new Error("Location name must be a string");
  }

  console.log(`Exploring ${locationName}...`);
  // Fetch locations and update cursor state
  const location = await state.api.fetchLocation(locationName);

  if (!location) {
    throw new Error(`Location ${locationName} not found`);
  }

  if (location.pokemon_encounters.length > 0) {
    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
      console.log(`  - ${encounter.pokemon.name}`);
    }
  } else {
    console.log("No pokemon found at this location");
  }
}
