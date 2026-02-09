import { useMemo, useState } from 'react';

export function GameJars({ onWin }: { onWin: (stars: number) => void }) {
  const total = 12;
  const [spend, setSpend] = useState(4);
  const [save, setSave] = useState(5);

  const share = useMemo(() => total - spend - save, [spend, save]);

  const valid = share >= 0;
  const balanced = valid && spend >= 2 && save >= 3 && share >= 1;
  const stars = balanced ? 3 : valid ? 1 : 0;

  return (
    <section style={{ marginTop: 16, padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
      <div style={{ opacity: 0.8, fontSize: 12 }}>Mini‑juego</div>
      <div style={{ fontWeight: 900, fontSize: 18, marginTop: 6 }}>Los 3 frascos</div>
      <div style={{ opacity: 0.9, marginTop: 8 }}>
        Tienes <b>{total}</b> monedas. Reparte entre <b>Gastar</b>, <b>Ahorrar</b> y <b>Compartir</b>.
      </div>

      <div style={{ marginTop: 14, display: 'grid', gap: 12 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <div style={{ fontWeight: 900 }}>Gastar: {spend}</div>
          <input
            type="range"
            min={0}
            max={total}
            value={spend}
            onChange={(e) => setSpend(Number(e.target.value))}
          />
        </label>

        <label style={{ display: 'grid', gap: 6 }}>
          <div style={{ fontWeight: 900 }}>Ahorrar: {save}</div>
          <input
            type="range"
            min={0}
            max={total}
            value={save}
            onChange={(e) => setSave(Number(e.target.value))}
          />
        </label>

        <div style={{
          padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)',
          background: valid ? 'transparent' : 'rgba(255,80,80,0.15)'
        }}>
          <div style={{ fontWeight: 900 }}>Compartir: {share}</div>
          {!valid ? (
            <div style={{ opacity: 0.9, marginTop: 6 }}>
              Te pasaste. Baja “Gastar” o “Ahorrar” hasta que compartir sea 0 o más.
            </div>
          ) : balanced ? (
            <div style={{ opacity: 0.9, marginTop: 6 }}>
              ¡Buen balance! Guardas para el futuro, disfrutas un poco y también compartes.
            </div>
          ) : (
            <div style={{ opacity: 0.9, marginTop: 6 }}>
              Consejo: intenta dejar al menos 1 moneda para compartir y 3 para ahorrar.
            </div>
          )}
        </div>

        {valid && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              onClick={() => onWin(stars)}
              style={{
                padding: '10px 12px', borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(0,200,120,0.18)',
                cursor: 'pointer', fontWeight: 900,
              }}
            >
              Guardar ({stars} ⭐)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
