import { useMemo, useState } from 'react';
import './App.css';

import { lessons } from './content/lessons';
import { quizzes } from './content/quizzes';
import { QuizView } from './components/QuizView';
import { GameNeedsWants } from './components/GameNeedsWants';
import { GameJars } from './components/GameJars';
import { GamePiggyBank } from './components/GamePiggyBank';
import { ParentPanel } from './components/ParentPanel';
import { CharacterPicker } from './components/CharacterPicker';
import { WorldMap } from './components/WorldMap';
import { Game2D } from './components/Game2D';
import { characters } from './content/characters';
import { worlds } from './content/worlds';
import { awardCoins, awardStars, loadProgress, markLessonCompleted, saveProgress, setQuizScore, spendCoins, type Progress, unlockLevel } from './lib/progress';

type View =
  | { kind: 'map' }
  | { kind: 'lesson'; lessonId: string }
  | { kind: 'parent' }
  | { kind: 'world2d' };

function App() {
  const [view, setView] = useState<View>({ kind: 'map' });
  const [progress, setProgress] = useState<Progress>(() => {
    // localStorage only exists in browser
    try {
      return loadProgress();
    } catch {
      return { completedLessons: {}, stars: 0, coins: 0, unlockedLevels: {}, quizScores: {} };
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
          <div style={{ fontWeight: 1100, fontSize: 20, letterSpacing: 0.2 }}>
            {progress.selectedCharacterId ? (
              <>
                <span style={{ marginRight: 10 }}>{characters.find(c => c.id === progress.selectedCharacterId)?.emoji}</span>
                Arcade Finanzas (6–8)
              </>
            ) : (
              'Arcade Finanzas (6–8)'
            )}
          </div>
          <div style={{ opacity: 0.85, fontSize: 12 }}>
            🪙 {progress.coins || 0} · ⭐ {progress.stars || 0}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button onClick={() => setView({ kind: 'map' })}>🌎 Mundos</button>
          <button onClick={() => setView({ kind: 'parent' })}>Padres/Maestros</button>
        </div>
      </header>

      {view.kind === 'map' && (
        <main style={{ marginTop: 16 }}>
          {!progress.selectedCharacterId ? (
            <CharacterPicker
              characters={characters}
              selectedId={progress.selectedCharacterId}
              onSelect={(id) => {
                const p = { ...progress, selectedCharacterId: id, unlockedLevels: { ...(progress.unlockedLevels || {}) } };
                saveProgress(p);
                setProgress(p);
              }}
            />
          ) : (
            <>
              <section style={{
                padding: 16,
                borderRadius: 18,
                border: '1px solid rgba(255,255,255,0.16)',
                background: 'linear-gradient(135deg, rgba(0,229,255,0.18), rgba(255,0,245,0.14))',
                boxShadow: '0 14px 40px rgba(0,0,0,0.35)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 1100, fontSize: 18 }}>Mapa de Mundos</div>
                    <div style={{ opacity: 0.9, marginTop: 6 }}>
                      Desbloquea niveles pagando monedas 🪙. ¡Juega y gana más!
                    </div>
                    <div style={{ opacity: 0.8, marginTop: 8, fontSize: 12 }}>
                      Tip: el primer nivel del Mundo 1 es gratis.
                    </div>
                  </div>
                  <button
                    onClick={() => setView({ kind: 'world2d' })}
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,183,3,0.28), rgba(0,229,255,0.20))',
                      fontWeight: 1100,
                    }}
                  >
                    🎮 Mundo 2D
                  </button>
                </div>
              </section>

              <WorldMap
                worlds={worlds}
                coins={progress.coins || 0}
                isLevelUnlocked={(levelId, costCoins) => {
                  if (costCoins === 0) return true;
                  return Boolean(progress.unlockedLevels?.[levelId]);
                }}
                onUnlock={(levelId, costCoins) => {
                  if (costCoins <= 0) return;
                  if ((progress.coins || 0) < costCoins) {
                    alert('No tienes suficientes monedas');
                    return;
                  }
                  if (!confirm(`¿Desbloquear por 🪙 ${costCoins}?`)) return;
                  const p = {
                    ...progress,
                    unlockedLevels: { ...(progress.unlockedLevels || {}) },
                    completedLessons: { ...(progress.completedLessons || {}) },
                    quizScores: { ...(progress.quizScores || {}) },
                  };
                  spendCoins(p, costCoins);
                  unlockLevel(p, levelId, costCoins);
                  saveProgress(p);
                  setProgress(p);
                }}
                onEnterLevel={(lessonId) => setView({ kind: 'lesson', lessonId })}
              />

              <div style={{ marginTop: 14, opacity: 0.75, fontSize: 12 }}>
                ¿Quieres cambiar de personaje? Reinicia progreso en Padres/Maestros.
              </div>
            </>
          )}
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

      {view.kind === 'world2d' && (
        <main style={{ marginTop: 16 }}>
          <Game2D
            onExit={() => setView({ kind: 'map' })}
            onCoinsSync={(coins) => {
              // sync shared currency into app progress
              const p = {
                ...progress,
                coins,
                unlockedLevels: { ...(progress.unlockedLevels || {}) },
                completedLessons: { ...(progress.completedLessons || {}) },
                quizScores: { ...(progress.quizScores || {}) },
              };
              saveProgress(p);
              setProgress(p);
            }}
          />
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
                  const p: Progress = { completedLessons: {}, stars: 0, coins: 0, unlockedLevels: {}, quizScores: {} };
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
