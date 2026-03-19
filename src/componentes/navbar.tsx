import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-red-600">
          TAB 2026
        </Link>

        <nav className="flex gap-4 text-sm font-medium text-neutral-700">
          <Link href="/">Início</Link>
          <Link href="/jogos">Jogos</Link>
          <Link href="/modalidades">Modalidades</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  );
}