import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white font-sans text-zinc-900">
      <div className="text-center">
        <h1 className="text-7xl font-black tracking-tighter">
          Poké<span className="text-red-600">Next</span>
        </h1>
        <p className="mt-4 text-zinc-500 text-lg font-medium">A Pokédex definitiva em React</p>
        <Link 
          href="/pokemon" 
          className="mt-8 inline-block rounded-2xl bg-red-600 px-10 py-4 font-bold text-white shadow-2xl shadow-red-200 transition-all hover:bg-red-700 hover:scale-105 active:scale-95"
        >
          Acessar Lista
        </Link>
      </div>
    </main>
  );
}