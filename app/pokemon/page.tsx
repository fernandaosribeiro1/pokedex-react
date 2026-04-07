import PokemonCard from "./pokemon-card";

export default async function PokemonListPage() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await response.json();

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12">
          <h1 className="text-5xl font-black text-zinc-900">POKEDEX<span className="text-red-600">Region</span></h1>
          <p className="text-zinc-500 font-bold">Selecione um Pokémon para ver seus atributos</p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.results.map((pokemon: { name: string }) => (
            <PokemonCard key={pokemon.name} name={pokemon.name} />
          ))}
        </div>
      </div>
    </div>
  );
}