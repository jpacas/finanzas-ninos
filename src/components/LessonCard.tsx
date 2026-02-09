import type { Lesson } from '../content/lessons';

export function LessonCard({ lesson, onOpen }: { lesson: Lesson; onOpen: (id: string) => void }) {
  return (
    <button
      onClick={() => onOpen(lesson.id)}
      style={{
        textAlign: 'left',
        width: '100%',
        padding: 16,
        borderRadius: 12,
        border: '1px solid rgba(255,255,255,0.15)',
        background: 'rgba(255,255,255,0.05)',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 800 }}>{lesson.title}</div>
          <div style={{ opacity: 0.8, fontSize: 12 }}>Edad: {lesson.ageRange} · {lesson.minutes} min</div>
        </div>
        <div style={{ opacity: 0.8 }}>Abrir →</div>
      </div>
    </button>
  );
}
