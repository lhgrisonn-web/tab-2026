import type { Atletica } from "../tipos/atletica.types";

type Props = {
  atleticas: Atletica[];
};

export function ListaAtleticas({ atleticas }: Props) {
  if (!atleticas.length) {
    return (
      <div className="rounded-3xl border border-neutral-200 bg-white p-6">
        <p className="text-sm text-neutral-600">Nenhuma atlética cadastrada.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {atleticas.map((atletica) => (
        <div
          key={atletica.id}
          className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-black">
                  {atletica.name}
                </h3>
              </div>

              <div className="space-y-2 text-sm text-neutral-700">
                <p>
                  <span className="font-semibold text-black">Nome curto:</span>{" "}
                  {atletica.short_name ?? "Não informado"}
                </p>

                <p>
                  <span className="font-semibold text-black">Status:</span>{" "}
                  {atletica.is_active ? "Ativa" : "Inativa"}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled
              className="rounded-2xl border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-400"
            >
              Editar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}