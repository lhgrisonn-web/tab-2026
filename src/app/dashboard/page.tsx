import { Navbar } from "@/components/navbar";
import { Container } from "@/components/container";
import { BotaoLogout } from "@/modulos/autenticacao/componentes/botao-logout";

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="py-10">
        <Container className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="mt-2 text-neutral-600">
                Área interna da plataforma TAB.
              </p>
            </div>

            <BotaoLogout />
          </div>
        </Container>
      </main>
    </>
  );
}