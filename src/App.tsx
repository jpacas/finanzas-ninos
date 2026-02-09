import { useMemo, useState } from 'react';
import './App.css';

import { lessons } from './content/lessons';
import { quizzes } from './content/quizzes';
import { LessonCard } from './components/LessonCard';
import { QuizView } from './components/QuizView';

type View =
  | { kind: 'home' }
  | { kind: 'lesson'; lessonId: string };

function App() {
  const [view, setView] = useState<View>({ kind: 'home' });

  const activeLesson = useMemo(() => {
    if (view.kind !== 'lesson') return null;
    return lessons.find((l) => l.id === view.lessonId) || null;
  }, [view]);

  const activeQuiz = useMemo(() => {
    if (!activeLesson) return null;
    return quizzes.find((q) => q.lessonId === activeLesson.id) || null;
  }, [activeLesson]);

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 20 }}>Educación financiera para peques</div>
          <div style={{ opacity: 0.8, fontSize: 12 }}>Lecciones cortas + quizzes (MVP)</div>
        </div>
        {view.kind !== 'home' && (
          <button
            onClick={() => setView({ kind: 'home' })}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.08)',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            ← Inicio
          </button>
        )}
      </header>

      {view.kind === 'home' && (
        <main style={{ marginTop: 16 }}>
          <section style={{ padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontWeight: 900 }}>¿Qué aprenderán?</div>
            <ul style={{ marginTop: 8, opacity: 0.9 }}>
              <li>Elegir: necesidades vs. deseos</li>
              <li>Ahorrar: metas y planes</li>
              <li>Organizar dinero: frascos de gastar/ahorrar/compartir</li>
            </ul>
            <div style={{ marginTop: 10, opacity: 0.85, fontSize: 12 }}>
              Siguiente paso: guardar progreso (estrellas) en el navegador y crear más lecciones.
            </div>
          </section>

          <section style={{ marginTop: 16, display: 'grid', gap: 10 }}>
            {lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} onOpen={(id) => setView({ kind: 'lesson', lessonId: id })} />
            ))}
          </section>
        </main>
      )}

      {view.kind === 'lesson' && activeLesson && (
        <main style={{ marginTop: 16 }}>
          <section style={{ padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ opacity: 0.8, fontSize: 12 }}>Lección · {activeLesson.minutes} min</div>
            <div style={{ fontWeight: 900, fontSize: 18, marginTop: 6 }}>{activeLesson.title}</div>

            <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
              {activeLesson.story.map((p) => (
                <p key={p} style={{ margin: 0, opacity: 0.92 }}>{p}</p>
              ))}
            </div>

            <div style={{ marginTop: 12, fontWeight: 800 }}>Ideas clave</div>
            <ul style={{ marginTop: 8, opacity: 0.9 }}>
              {activeLesson.keyIdeas.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>

            <div style={{ marginTop: 12, fontWeight: 800 }}>Actividad</div>
            <div style={{ opacity: 0.92, marginTop: 6 }}>{activeLesson.activity}</div>
          </section>

          {activeQuiz && <QuizView quiz={activeQuiz} />}
        </main>
      )}

      {view.kind === 'lesson' && !activeLesson && (
        <main style={{ marginTop: 16 }}>
          <div style={{ padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
            No encontré esa lección.
          </div>
        </main>
      )}

      <footer style={{ marginTop: 18, opacity: 0.6, fontSize: 12 }}>
        MVP: contenido educativo simple · sin cuentas · sin tracking.
      </footer>
    </div>
  );
}

export default App;
