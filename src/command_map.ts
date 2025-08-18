import type { State } from "./state.js";

export async function commandMap(state: State) {
  // Fetch locations and update cursor state
  const locations = await state.api.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = locations.next;
  state.previousLocationsURL = locations.previous;

  // Display locations
  locations.results.forEach((location) => {
    console.log(location.name);
  });
}

export async function commandMapBack(state: State) {
  // Check if we're on the first page
  if (state.previousLocationsURL === null) {
    console.log("you're on the first page");
    return;
  }

  // Fetch previous locations and update cursor state
  const locations = await state.api.fetchLocations(state.previousLocationsURL);
  state.nextLocationsURL = locations.next;
  state.previousLocationsURL = locations.previous;

  // Display locations
  locations.results.forEach((location) => {
    console.log(location.name);
  });
}
