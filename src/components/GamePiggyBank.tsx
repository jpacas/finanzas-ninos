import { useMemo, useState } from 'react';

type Goal = { id: string; label: string; cost: number };

const goals: Goal[] = [
  { id: 'stickers', label: 'Paquete de stickers', cost: 12 },
  { id: 'book', label: 'Un libro', cost: 25 },
  { id: 'ball', label: 'Una pelota', cost: 35 },
  { id: 'bike', label: 'Una bicicleta', cost: 50 },
];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function GamePiggyBank({
  onWin,
}: {
  onWin: (result: { coinsEarned: number; starsEarned: number }) => void;
}) {
  const [goalId, setGoalId] = useState<Goal['id']>('bike');
  const goal = useMemo(() => goals.find((g) => g.id === goalId)!, [goalId]);

  const [saved, setSaved] = useState(0);
  const [daily, setDaily] = useState(3);
  const [days, setDays] = useState(0);
  const [claimed, setClaimed] = useState(false);

  const pct = Math.round((clamp(saved, 0, goal.cost) / goal.cost) * 100);
  const done = saved >= goal.cost;

  // Recompensa simple: mientras menos días, más estrellas.
  const starsEarned = done ? (days <= 10 ? 3 : days <= 16 ? 2 : 1) : 0;
  const coinsEarned = done ? clamp(10 - Math.floor(days / 4), 3, 10) : 0;

  return (
    <section style={{ marginTop: 16, padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
      <div style={{ opacity: 0.8, fontSize: 12 }}>Mini‑juego</div>
      <div style={{ fontWeight: 900, fontSize: 18, marginTop: 6 }}>Alcancía: ahorrar para una meta</div>
      <div style={{ opacity: 0.9, marginTop: 8 }}>
        Elige una meta y ahorra poquito cada “día”. Cuando llegues, ganas monedas y ⭐.
      </div>

      <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
        <label style={{ display: 'grid', gap: 6 }}>
          <div style={{ fontWeight: 900 }}>Meta</div>
          <select
            value={goalId}
            onChange={(e) => {
              setGoalId(e.target.value as Goal['id']);
              setSaved(0);
              setDays(0);
              setClaimed(false);
            }}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.06)',
              color: 'white',
            }}
          >
            {goals.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label} ({g.cost} monedas)
              </option>
            ))}
          </select>
        </label>

        <div style={{ padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ opacity: 0.8, fontSize: 12 }}>Ahorrado</div>
              <div style={{ fontWeight: 900, fontSize: 22 }}>{saved}/{goal.cost} monedas</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ opacity: 0.8, fontSize: 12 }}>Días</div>
              <div style={{ fontWeight: 900, fontSize: 22 }}>{days}</div>
            </div>
          </div>

          <div style={{ marginTop: 10, height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.10)' }}>
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                borderRadius: 999,
                background: 'rgba(0,200,120,0.6)',
              }}
            />
          </div>
          <div style={{ marginTop: 6, opacity: 0.85, fontSize: 12 }}>{pct}%</div>
        </div>

        <label style={{ display: 'grid', gap: 6 }}>
          <div style={{ fontWeight: 900 }}>¿Cuánto ahorrarás por día? {daily}</div>
          <input type="range" min={1} max={8} value={daily} onChange={(e) => setDaily(Number(e.target.value))} />
        </label>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              if (done) return;
              setSaved((s) => s + daily);
              setDays((d) => d + 1);
            }}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.08)',
              cursor: 'pointer',
              fontWeight: 900,
            }}
          >
            Pasó 1 día → ahorrar
          </button>

          <button
            onClick={() => {
              setSaved(0);
              setDays(0);
              setClaimed(false);
            }}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.06)',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            Reiniciar
          </button>
        </div>

        {done && (
          <div style={{ padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(0,200,120,0.10)' }}>
            <div style={{ fontWeight: 900 }}>¡Meta lograda!</div>
            <div style={{ opacity: 0.92, marginTop: 6 }}>
              Recompensa: {coinsEarned} monedas + {starsEarned} ⭐
            </div>
            <button
              disabled={claimed}
              onClick={() => {
                if (claimed) return;
                onWin({ coinsEarned, starsEarned });
                setClaimed(true);
              }}
              style={{
                marginTop: 10,
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.15)',
                background: claimed ? 'rgba(255,255,255,0.06)' : 'rgba(0,200,120,0.18)',
                cursor: claimed ? 'default' : 'pointer',
                fontWeight: 900,
                opacity: claimed ? 0.6 : 1,
              }}
            >
              {claimed ? 'Recompensa guardada' : 'Guardar recompensa'}
            </button>
          </div>
        )}

        <div style={{ opacity: 0.8, fontSize: 12 }}>
          Tip: ahorrar poco pero seguido es más fácil que ahorrar mucho de golpe.
        </div>
      </div>
    </section>
  );
}
