import { Cache } from "./pokecache.js";

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export type PokemonData = {
  id: number;
  name: string;
  base_experience: number;
};

export type LocationAreaData = {
  id: number;
  name: string;
  pokemon_encounters: { 
    pokemon: { name: string; url: string } 
  }[];
};


export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache = new Cache(1000 * 60 * 5);

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area/`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch locations");
    const data: ShallowLocations = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchLocationArea(areaName: string): Promise<LocationAreaData> {
  const url = `${PokeAPI.baseURL}/location-area/${areaName}`;
  const cached = this.cache.get<LocationAreaData>(url);
  if (cached) return cached;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Location "${areaName}" not found`);

  const data: LocationAreaData = await res.json();
  this.cache.add(url, data);
  return data;
}


  async fetchPokemon(name: string): Promise<PokemonData> {
    const url = `${PokeAPI.baseURL}/pokemon/${name.toLowerCase()}`;
    const cached = this.cache.get<PokemonData>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Pokemon "${name}" not found`);

    const data: PokemonData = await res.json();
    this.cache.add(url, data);
    return data;
  }
}
