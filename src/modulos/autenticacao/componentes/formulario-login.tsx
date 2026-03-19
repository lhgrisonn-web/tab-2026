"use client";

import { useActionState } from "react";
import { loginAction } from "../acoes/login";

const estadoInicial = {
  erro: "",
  sucesso: "",
};

export function FormularioLogin() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    estadoInicial
  );

  return (
    <form action={formAction} className="max-w-md space-y-4 rounded-2xl border p-6">
      <div>
        <label className="mb-1 block text-sm font-medium">E-mail</label>
        <input
          type="email"
          name="email"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="voce@email.com"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Senha</label>
        <input
          type="password"
          name="senha"
          className="w-full rounded-xl border px-3 py-2"
          placeholder="********"
          required
        />
      </div>

      {state?.erro ? <p className="text-sm text-red-600">{state.erro}</p> : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}