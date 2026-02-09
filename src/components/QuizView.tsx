import { useMemo, useState } from 'react';
import type { Quiz } from '../content/quizzes';

export function QuizView({ quiz, onFinish }: { quiz: Quiz; onFinish?: (result: { correct: number; total: number }) => void }) {
  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const q = quiz.questions[i];
  const done = i >= quiz.questions.length;

  const scoreText = useMemo(() => {
    const total = quiz.questions.length;
    return `${correct}/${total}`;
  }, [correct, quiz.questions.length]);

  if (done) {
    const total = quiz.questions.length;
    return (
      <div style={{ marginTop: 16, padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
        <div style={{ fontWeight: 900, fontSize: 18 }}>¡Listo!</div>
        <div style={{ opacity: 0.85, marginTop: 8 }}>Puntaje: {scoreText}</div>
        <div style={{ opacity: 0.85, marginTop: 8 }}>Tip: repite el quiz mañana para recordar mejor.</div>
        {onFinish && (
          <button
            onClick={() => onFinish({ correct, total })}
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(0,200,120,0.18)',
              cursor: 'pointer',
              fontWeight: 900,
            }}
          >
            Guardar resultado
          </button>
        )}
      </div>
    );
  }

  return (
    <div style={{ marginTop: 16, padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)' }}>
      <div style={{ opacity: 0.8, fontSize: 12 }}>Quiz · {quiz.title}</div>
      <div style={{ fontWeight: 900, marginTop: 8 }}>{q.question}</div>

      <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
        {q.options.map((opt, idx) => {
          const selected = picked === idx;
          const isAnswer = idx === q.answerIndex;
          const show = picked !== null;
          const bg = !show
            ? 'rgba(255,255,255,0.06)'
            : isAnswer
              ? 'rgba(0,200,120,0.25)'
              : selected
                ? 'rgba(255,80,80,0.25)'
                : 'rgba(255,255,255,0.06)';

          return (
            <button
              key={opt}
              onClick={() => {
                if (picked !== null) return;
                setPicked(idx);
                if (idx === q.answerIndex) setCorrect((c) => c + 1);
              }}
              style={{
                textAlign: 'left',
                padding: 12,
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.15)',
                background: bg,
                cursor: picked === null ? 'pointer' : 'default',
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div style={{ marginTop: 12, opacity: 0.9 }}>
          <div style={{ fontSize: 12, opacity: 0.8 }}>Explicación</div>
          <div>{q.explain}</div>

          <button
            onClick={() => {
              setPicked(null);
              setI((x) => x + 1);
            }}
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.08)',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
