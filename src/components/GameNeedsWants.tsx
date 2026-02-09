import { useMemo, useState } from 'react';

type Card = { id: string; label: string; kind: 'need' | 'want' };

const cards: Card[] = [
  { id: 'water', label: 'Agua', kind: 'need' },
  { id: 'notebook', label: 'Cuaderno', kind: 'need' },
  { id: 'jacket', label: 'Chaqueta', kind: 'need' },
  { id: 'candy', label: 'Dulces', kind: 'want' },
  { id: 'toy', label: 'Juguete', kind: 'want' },
  { id: 'game', label: 'Videojuego', kind: 'want' },
];

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function GameNeedsWants({ onWin }: { onWin: (stars: number) => void }) {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<Record<string, 'need' | 'want'>>({});

  const deck = useMemo(() => shuffle(cards), [round]);

  const total = deck.length;
  const done = Object.keys(picked).length === total;

  const correct = done
    ? deck.filter((c) => picked[c.id] === c.kind).length
    : 0;

  const stars = done ? (correct === total ? 3 : correct >= total - 1 ? 2 : 1) : 0;

  return (
    <section style={{ marginTop: 16, padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
      <div style={{ opacity: 0.8, fontSize: 12 }}>Mini‑juego</div>
      <div style={{ fontWeight: 900, fontSize: 18, marginTop: 6 }}>¿Necesidad o deseo?</div>
      <div style={{ opacity: 0.9, marginTop: 8 }}>
        Elige para cada tarjeta si es <b>NECESIDAD</b> o <b>DESEO</b>.
      </div>

      <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
        {deck.map((c) => {
          const choice = picked[c.id];
          return (
            <div key={c.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10,
              padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)'
            }}>
              <div style={{ fontWeight: 800 }}>{c.label}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setPicked((p) => ({ ...p, [c.id]: 'need' }))}
                  style={{
                    padding: '8px 10px', borderRadius: 10,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: choice === 'need' ? 'rgba(0,200,120,0.25)' : 'rgba(255,255,255,0.06)',
                    cursor: 'pointer', fontWeight: 800,
                  }}
                >
                  Necesidad
                </button>
                <button
                  onClick={() => setPicked((p) => ({ ...p, [c.id]: 'want' }))}
                  style={{
                    padding: '8px 10px', borderRadius: 10,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: choice === 'want' ? 'rgba(255,200,0,0.18)' : 'rgba(255,255,255,0.06)',
                    cursor: 'pointer', fontWeight: 800,
                  }}
                >
                  Deseo
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {done && (
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ fontWeight: 900 }}>Resultado: {correct}/{total}</div>
          <div style={{ opacity: 0.9, marginTop: 6 }}>Ganas {stars} ⭐</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
            <button
              onClick={() => { onWin(stars); }}
              style={{
                padding: '10px 12px', borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(0,200,120,0.18)',
                cursor: 'pointer', fontWeight: 900,
              }}
            >
              Guardar estrellas
            </button>
            <button
              onClick={() => { setPicked({}); setRound((r) => r + 1); }}
              style={{
                padding: '10px 12px', borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.08)',
                cursor: 'pointer', fontWeight: 800,
              }}
            >
              Jugar otra vez
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
