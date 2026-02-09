import { useEffect, useRef } from 'react';
import { createGame } from '../game/PhaserWorld';
import { createTouchControls } from '../game/touchControls';

export function Game2D({
  onExit,
  onCoinsSync,
}: {
  onExit: () => void;
  onCoinsSync?: (coins: number) => void;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    host.style.position = 'relative';

    const touch = createTouchControls(host);
    const game = createGame(host, {
      onSyncToApp: (s) => onCoinsSync?.(s.coins),
    });

    return () => {
      touch.destroy();
      game.destroy();
    };
  }, [onCoinsSync]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ fontWeight: 1100, letterSpacing: 0.2 }}>🎮 Mundo 2D (beta)</div>
        <button onClick={onExit}>← Salir</button>
      </div>
      <div
        ref={hostRef}
        style={{
          marginTop: 12,
          borderRadius: 18,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.16)',
          background: 'rgba(0,0,0,0.25)',
          boxShadow: '0 14px 40px rgba(0,0,0,0.35)',
          minHeight: 520,
        }}
      />
      <div style={{ marginTop: 10, opacity: 0.75, fontSize: 12 }}>
        Controles: teclado (flechas) o botones táctiles. El día avanza automáticamente al completar la misión.
      </div>
    </div>
  );
}
