import type { World } from '../content/worlds';

export function WorldMap({
  worlds,
  coins,
  isLevelUnlocked,
  onUnlock,
  onEnterLevel,
}: {
  worlds: World[];
  coins: number;
  isLevelUnlocked: (levelId: string, costCoins: number) => boolean;
  onUnlock: (levelId: string, costCoins: number) => void;
  onEnterLevel: (lessonId: string) => void;
}) {
  return (
    <div style={{ marginTop: 16, display: 'grid', gap: 14 }}>
      {worlds.map((w) => (
        <section
          key={w.id}
          style={{
            padding: 16,
            borderRadius: 18,
            border: '1px solid rgba(255,255,255,0.16)',
            background: `radial-gradient(1200px 200px at 20% 0%, ${w.neon}33, rgba(0,0,0,0)), linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))`,
            boxShadow: '0 14px 40px rgba(0,0,0,0.35)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 1100, fontSize: 18 }}>
                <span style={{ marginRight: 8 }}>{w.icon}</span>
                {w.title}
              </div>
              <div style={{ opacity: 0.85, marginTop: 4 }}>{w.subtitle}</div>
            </div>
            <div style={{
              padding: '8px 10px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(0,0,0,0.22)',
              fontWeight: 900,
            }}>
              🪙 {coins}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
            {w.levels.map((lvl) => {
              const unlocked = isLevelUnlocked(lvl.id, lvl.costCoins);
              const canBuy = coins >= lvl.costCoins;
              return (
                <div
                  key={lvl.id}
                  style={{
                    padding: 12,
                    borderRadius: 16,
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: unlocked ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.18)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 1000 }}>{lvl.title}</div>
                    <div style={{ opacity: 0.85, fontSize: 12, marginTop: 2 }}>
                      {unlocked ? 'Desbloqueado ✅' : `Costo: 🪙 ${lvl.costCoins}`}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {unlocked ? (
                      <button
                        onClick={() => onEnterLevel(lvl.lessonId)}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 14,
                          border: '1px solid rgba(255,255,255,0.16)',
                          background: 'linear-gradient(135deg, rgba(0,229,255,0.25), rgba(255,0,245,0.18))',
                          cursor: 'pointer',
                          fontWeight: 1100,
                        }}
                      >
                        Jugar
                      </button>
                    ) : (
                      <button
                        disabled={!canBuy}
                        onClick={() => onUnlock(lvl.id, lvl.costCoins)}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 14,
                          border: '1px solid rgba(255,255,255,0.16)',
                          background: canBuy
                            ? 'linear-gradient(135deg, rgba(255,183,3,0.28), rgba(255,0,245,0.18))'
                            : 'rgba(255,255,255,0.06)',
                          cursor: canBuy ? 'pointer' : 'not-allowed',
                          fontWeight: 1100,
                          opacity: canBuy ? 1 : 0.6,
                        }}
                      >
                        Desbloquear
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
