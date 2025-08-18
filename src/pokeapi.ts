import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval: number) {
    this.cache = new Cache(cacheInterval);
  }

  clearCache() {
    this.cache.stopReapLoop();
  }

  async fetchLocations(pageURL: string | null): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
    const cachedResult = this.cache.get<ShallowLocations>(url);
    if (cachedResult) {
      return cachedResult;
    }

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const locations: ShallowLocations = await response.json();
      this.cache.add(url, locations);
      return locations;
    } catch (e) {
      throw new Error(`Error fetching locations: ${(e as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cachedResult = this.cache.get<Location>(url);
    if (cachedResult) {
      return cachedResult;
    }

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const location: Location = await response.json();
      this.cache.add(url, location);
      return location;
    } catch (e) {
      throw new Error(`Error fetching location: ${(e as Error).message}`);
    }
  }
}

export interface Location {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: any; // EncounterMethodRate[]
  location: Location;
  names: Name[];
  pokemon_encounters: any; // PokemonEncounter[]
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export interface Name {
  name: string;
  language: Language;
}

export interface Language {
  name: string;
  url: string;
}
