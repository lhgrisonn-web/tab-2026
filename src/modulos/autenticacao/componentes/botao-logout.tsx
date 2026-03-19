import { logoutAction } from "../acoes/logout";

export function BotaoLogout() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="rounded-xl border px-4 py-2 text-sm font-medium"
      >
        Sair
      </button>
    </form>
  );
}