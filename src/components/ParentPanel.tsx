import type { Lesson } from '../content/lessons';
import type { Quiz } from '../content/quizzes';
import type { Progress } from '../lib/progress';

export function ParentPanel({
  progress,
  lessons,
  quizzes,
  onReset,
}: {
  progress: Progress;
  lessons: Lesson[];
  quizzes: Quiz[];
  onReset: () => void;
}) {
  const completedCount = Object.keys(progress.completedLessons || {}).length;

  return (
    <section style={{ marginTop: 16, padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 18 }}>Modo Padres / Maestros</div>
          <div style={{ opacity: 0.8, fontSize: 12 }}>Progreso guardado en este navegador (local).</div>
        </div>
        <button
          onClick={onReset}
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.15)',
            background: 'rgba(255,80,80,0.15)',
            cursor: 'pointer',
            fontWeight: 800,
          }}
        >
          Reiniciar progreso
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginTop: 14 }}>
        <div style={{ padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ opacity: 0.8, fontSize: 12 }}>Monedas</div>
          <div style={{ fontWeight: 900, fontSize: 26 }}>{progress.coins || 0}</div>
        </div>
        <div style={{ padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ opacity: 0.8, fontSize: 12 }}>Estrellas</div>
          <div style={{ fontWeight: 900, fontSize: 26 }}>{progress.stars || 0}</div>
        </div>
        <div style={{ padding: 12, borderRadius: 12, border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ opacity: 0.8, fontSize: 12 }}>Lecciones completadas</div>
          <div style={{ fontWeight: 900, fontSize: 26 }}>{completedCount}/{lessons.length}</div>
        </div>
      </div>

      <div style={{ marginTop: 14, fontWeight: 900 }}>Detalle</div>
      <ul style={{ marginTop: 8, opacity: 0.92 }}>
        {lessons.map((l) => {
          const done = Boolean(progress.completedLessons?.[l.id]);
          const quiz = quizzes.find((q) => q.lessonId === l.id);
          const score = quiz ? progress.quizScores?.[quiz.id] : undefined;
          return (
            <li key={l.id} style={{ marginTop: 6 }}>
              <span style={{ fontWeight: 800 }}>{l.title}</span>
              {done ? ' — completada' : ' — pendiente'}
              {score ? ` · quiz ${score.correct}/${score.total}` : ''}
            </li>
          );
        })}
      </ul>

      <div style={{ marginTop: 10, opacity: 0.75, fontSize: 12 }}>
        Sugerencia didáctica: 5–8 minutos por sesión. Repetir el mini‑juego al día siguiente mejora la retención.
      </div>
    </section>
  );
}
