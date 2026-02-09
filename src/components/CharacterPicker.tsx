import type { Character } from '../content/characters';

export function CharacterPicker({
  characters,
  selectedId,
  onSelect,
}: {
  characters: Character[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <section style={{
      marginTop: 16,
      padding: 16,
      borderRadius: 16,
      border: '1px solid rgba(255,255,255,0.16)',
      background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
      boxShadow: '0 10px 30px rgba(0,0,0,0.25)'
    }}>
      <div style={{ fontWeight: 1000, fontSize: 16, letterSpacing: 0.2 }}>Elige tu personaje</div>
      <div style={{ opacity: 0.85, marginTop: 6, fontSize: 12 }}>Tu personaje te acompaña en los mundos.</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginTop: 12 }}>
        {characters.map((c) => {
          const active = c.id === selectedId;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              style={{
                padding: 12,
                borderRadius: 16,
                border: active ? `2px solid ${c.color}` : '1px solid rgba(255,255,255,0.14)',
                background: active ? `linear-gradient(135deg, ${c.color}33, rgba(255,255,255,0.06))` : 'rgba(255,255,255,0.05)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontSize: 28 }}>{c.emoji}</div>
                <div>
                  <div style={{ fontWeight: 1000 }}>{c.name}</div>
                  <div style={{ opacity: 0.75, fontSize: 11 }}>Color: {c.color}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
