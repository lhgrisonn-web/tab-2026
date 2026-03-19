import Link from "next/link";
import { Navbar } from "@/componentes/navbar";
import { Container } from "@/componentes/container";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-100 text-neutral-900">
      <Navbar />

      <Container>
        <section className="py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-600">
            TAB 2026
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            Taça das Atléticas Beltronenses
          </h1>

          <p className="mt-4 max-w-2xl text-base text-neutral-600">
            Plataforma oficial para acompanhar modalidades, jogos, resultados e classificações em tempo real.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/jogos"
              className="rounded-xl bg-red-600 px-5 py-3 text-white"
            >
              Ver jogos
            </Link>

            <Link
              href="/modalidades"
              className="rounded-xl border border-neutral-300 bg-white px-5 py-3 text-neutral-900"
            >
              Ver modalidades
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
}