import { Navbar } from "@/components/navbar";
import { Container } from "@/components/container";
import { FormularioLogin } from "@/modulos/autenticacao/componentes/formulario-login";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="py-10">
        <Container className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Login</h1>
            <p className="mt-2 text-neutral-600">
              Entre com seu e-mail e senha para acessar a plataforma.
            </p>
          </div>

          <FormularioLogin />
        </Container>
      </main>
    </>
  );
}