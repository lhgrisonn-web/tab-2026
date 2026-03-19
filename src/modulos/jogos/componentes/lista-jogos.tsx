import type { JogoListaItem } from "../tipos/jogo.types";

type Props = {
  jogos: JogoListaItem[];
};

export function ListaJogos({ jogos }: Props) {
  if (!jogos.length) {
    return (
      <div className="rounded-3xl border bg-white p-6">
        <p className="text-sm text-neutral-600">Nenhum jogo cadastrado.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {jogos.map((jogo) => (
        <div key={jogo.id} className="rounded-3xl border bg-white p-6">
          <h3 className="text-xl font-bold">
            {jogo.mandante} x {jogo.visitante}
          </h3>

          <div className="mt-3 space-y-2 text-sm text-neutral-600">
            <p><strong>Modalidade:</strong> {jogo.modalidade}</p>
            <p><strong>Local:</strong> {jogo.local}</p>
            <p><strong>Data:</strong> {jogo.data}</p>
            <p><strong>Hora:</strong> {jogo.hora}</p>
            <p><strong>Status:</strong> {jogo.status}</p>
            <p><strong>Placar:</strong> {jogo.placar}</p>
          </div>
        </div>
      ))}
    </div>
  );
}