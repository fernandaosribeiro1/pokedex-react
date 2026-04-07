import Link from "next/link";

export default function PokemonCard({ name }: { name: string }) {
  return (
    <Link href={`/pokemon/${name}`} className="group">
      <div className="rounded-3xl border-2 border-zinc-100 bg-white p-6 transition-all duration-300 group-hover:border-red-500 group-hover:shadow-xl group-hover:shadow-red-50">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Pokémon</span>
        <h2 className="text-2xl font-bold capitalize text-zinc-800 group-hover:text-red-600">{name}</h2>
        <div className="mt-4 flex items-center justify-between font-bold text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Detalhes</span>
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}