import { useMemo, useState } from 'react';
import './App.css';

import { lessons } from './content/lessons';
import { quizzes } from './content/quizzes';
import { LessonCard } from './components/LessonCard';
import { QuizView } from './components/QuizView';
import { GameNeedsWants } from './components/GameNeedsWants';
import { GameJars } from './components/GameJars';
import { GamePiggyBank } from './components/GamePiggyBank';
import { ParentPanel } from './components/ParentPanel';
import { awardCoins, awardStars, loadProgress, markLessonCompleted, saveProgress, setQuizScore, type Progress } from './lib/progress';

type View =
  | { kind: 'home' }
  | { kind: 'lesson'; lessonId: string }
  | { kind: 'parent' };

function App() {
  const [view, setView] = useState<View>({ kind: 'home' });
  const [progress, setProgress] = useState<Progress>(() => {
    // localStorage only exists in browser
    try {
      return loadProgress();
    } catch {
      return { completedLessons: {}, stars: 0, coins: 0, quizScores: {} };
    }
  });

  const [parentUnlocked, setParentUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const PARENT_PIN = '1234';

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
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 20 }}>Educación financiera (6–8)</div>
          <div style={{ opacity: 0.8, fontSize: 12 }}>
            Mini‑juegos + quizzes · 🪙 {progress.coins || 0} · ⭐ {progress.stars || 0}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            onClick={() => setView({ kind: 'parent' })}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.08)',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            Padres/Maestros
          </button>
          {view.kind !== 'home' && (
            <button
              onClick={() => setView({ kind: 'home' })}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.08)',
                cursor: 'pointer',
                fontWeight: 800,
              }}
            >
              ← Inicio
            </button>
          )}
        </div>
      </header>

      {view.kind === 'home' && (
        <main style={{ marginTop: 16 }}>
          <section style={{ padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontWeight: 900 }}>¿Qué aprenderán? (6–8 años)</div>
            <ul style={{ marginTop: 8, opacity: 0.9 }}>
              <li>Elegir: necesidades vs. deseos</li>
              <li>Ahorrar para una meta</li>
              <li>Repartir dinero: gastar/ahorrar/compartir</li>
            </ul>
            <div style={{ marginTop: 10, opacity: 0.85, fontSize: 12 }}>
              Ganan ⭐ por mini‑juegos y quizzes. (Se guarda en este navegador.)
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

            <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  const p = { ...progress, completedLessons: { ...progress.completedLessons } };
                  markLessonCompleted(p, activeLesson.id);
                  saveProgress(p);
                  setProgress(p);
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
                Marcar como completada
              </button>
            </div>
          </section>

          {activeLesson.game === 'needs-wants' && (
            <GameNeedsWants
              onWin={(stars) => {
                const p = { ...progress, completedLessons: { ...progress.completedLessons }, quizScores: { ...progress.quizScores } };
                awardStars(p, stars);
                awardCoins(p, stars * 2);
                saveProgress(p);
                setProgress(p);
              }}
            />
          )}

          {activeLesson.game === 'jars' && (
            <GameJars
              onWin={(stars) => {
                const p = { ...progress, completedLessons: { ...progress.completedLessons }, quizScores: { ...progress.quizScores } };
                awardStars(p, stars);
                awardCoins(p, stars * 2);
                saveProgress(p);
                setProgress(p);
              }}
            />
          )}

          {activeLesson.game === 'piggy' && (
            <GamePiggyBank
              onWin={({ coinsEarned, starsEarned }) => {
                const p = { ...progress, completedLessons: { ...progress.completedLessons }, quizScores: { ...progress.quizScores } };
                awardStars(p, starsEarned);
                awardCoins(p, coinsEarned);
                saveProgress(p);
                setProgress(p);
              }}
            />
          )}

          {activeQuiz && (
            <QuizView
              quiz={activeQuiz}
              onFinish={({ correct, total }) => {
                const p = { ...progress, completedLessons: { ...progress.completedLessons }, quizScores: { ...progress.quizScores } };
                setQuizScore(p, activeQuiz.id, correct, total);
                awardStars(p, correct === total ? 2 : 1);
                awardCoins(p, correct === total ? 5 : 3);
                saveProgress(p);
                setProgress(p);
              }}
            />
          )}
        </main>
      )}

      {view.kind === 'parent' && (
        <main style={{ marginTop: 16 }}>
          <section style={{ padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
            {!parentUnlocked ? (
              <>
                <div style={{ fontWeight: 900, fontSize: 18 }}>Acceso adultos</div>
                <div style={{ opacity: 0.85, marginTop: 8 }}>
                  Ingresa un PIN para ver progreso. (Por ahora el PIN es <b>1234</b>; luego lo hacemos configurable.)
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                  <input
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="PIN"
                    inputMode="numeric"
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: '1px solid rgba(255,255,255,0.15)',
                      background: 'rgba(255,255,255,0.06)',
                      color: 'white',
                    }}
                  />
                  <button
                    onClick={() => {
                      if (pin === PARENT_PIN) setParentUnlocked(true);
                      else alert('PIN incorrecto');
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
                    Entrar
                  </button>
                </div>
              </>
            ) : (
              <ParentPanel
                progress={progress}
                lessons={lessons}
                quizzes={quizzes}
                onReset={() => {
                  if (!confirm('¿Seguro que deseas reiniciar el progreso?')) return;
                  const p: Progress = { completedLessons: {}, stars: 0, coins: 0, quizScores: {} };
                  saveProgress(p);
                  setProgress(p);
                }}
              />
            )}
          </section>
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
        MVP: mini‑juegos + quizzes · progreso local · sin cuentas.
      </footer>
    </div>
  );
}

export default App;
