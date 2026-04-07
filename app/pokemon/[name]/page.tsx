import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PokemonDetailsPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;

  // 1. Evita que o Next tente buscar arquivos que não são pokémons
  if (name.includes('.') || name === 'favicon.ico') return null;

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  // 2. Verifica se a resposta da API deu erro antes de tentar transformar em JSON
  if (!response.ok) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-xl font-bold">Pokémon não encontrado!</h1>
        <Link href="/pokemon" className="text-blue-500 underline mt-4">Voltar para a lista</Link>
      </div>
    );
  }

  const pokemon = await response.json();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-100 p-6">
      <Link href="/pokemon" className="mb-8 font-black uppercase text-zinc-400 hover:text-red-600 tracking-widest transition-colors">
        ← Voltar
      </Link>

      <div className="w-full max-w-md overflow-hidden rounded-[3rem] bg-white shadow-2xl">
        <div className="bg-gradient-to-br from-red-500 to-red-700 p-12 text-center text-white">
          <h1 className="text-5xl font-black capitalize drop-shadow-lg">{name}</h1>
          <p className="mt-2 font-mono text-red-200">#ID: {pokemon.id}</p>
        </div>

        <div className="relative -mt-24 flex justify-center">
          <div className="rounded-full bg-white p-4 shadow-2xl">
            <img 
              src={pokemon.sprites.other["official-artwork"].front_default} 
              alt={name}
              className="h-44 w-44 object-contain"
            />
          </div>
        </div>

        <div className="p-12">
          <div className="grid grid-cols-2 gap-8 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Peso</p>
              <p className="text-3xl font-black text-zinc-800">{pokemon.weight / 10}kg</p>
            </div>
            <div className="border-l border-zinc-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Altura</p>
              <p className="text-3xl font-black text-zinc-800">{pokemon.height / 10}m</p>
            </div>
          </div>
          
          <div className="mt-10 text-center">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Tipos</p>
            <div className="flex justify-center gap-2">
              {pokemon.types.map((t: any) => (
                <span key={t.type.name} className="rounded-full bg-zinc-900 px-6 py-2 text-xs font-black uppercase text-white">
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}