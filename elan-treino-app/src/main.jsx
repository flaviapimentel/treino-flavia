import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { WORKOUTS, INITIAL_GOALS } from "./data";
import { loadJSON, saveJSON, storageKeys } from "./storage";

const tabs = [
  ["home", "Início", "⌂"],
  ["history", "Histórico", "◷"],
  ["body", "Corpo", "♡"]
];

const formatDate = (value) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short"
  });

const todayISO = () => new Date().toISOString().slice(0, 10);

function App() {
  const [screen, setScreen] = useState("home");
  const [sessions, setSessions] = useState(() => loadJSON(storageKeys.sessions, []));
  const [bodyEntries, setBodyEntries] = useState(() => loadJSON(storageKeys.body, []));
  const [goals, setGoals] = useState(() => loadJSON(storageKeys.goals, INITIAL_GOALS));
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [draft, setDraft] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => saveJSON(storageKeys.sessions, sessions), [sessions]);
  useEffect(() => saveJSON(storageKeys.body, bodyEntries), [bodyEntries]);
  useEffect(() => saveJSON(storageKeys.goals, goals), [goals]);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const startWorkout = (name) => {
    const workout = WORKOUTS[name];
    const last = [...sessions].reverse().find((s) => s.workout === name);
    const exercises = workout.exercises.map((exercise, index) => ({
      ...exercise,
      notes: "",
      setsData: Array.from({ length: exercise.sets }, (_, setIndex) => ({
        weight:
          last?.exercises?.[index]?.setsData?.[setIndex]?.weight ??
          exercise.startWeight,
        reps: "",
        done: false
      }))
    }));
    setActiveWorkout(name);
    setDraft({ date: todayISO(), exercises });
    setScreen("workout");
  };

  const saveWorkout = () => {
    if (!draft || !activeWorkout) return;
    setSessions((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        date: draft.date,
        workout: activeWorkout,
        exercises: draft.exercises,
        createdAt: Date.now()
      }
    ]);
    notify("Treino salvo com sucesso ✦");
    setActiveWorkout(null);
    setDraft(null);
    setScreen("home");
  };

  return (
    <div className="app-shell">
      {screen === "home" && (
        <Home
          sessions={sessions}
          goals={goals}
          bodyEntries={bodyEntries}
          onStart={startWorkout}
          onOpenHistory={() => setScreen("history")}
          onOpenBody={() => setScreen("body")}
        />
      )}

      {screen === "workout" && draft && activeWorkout && (
        <WorkoutScreen
          workoutName={activeWorkout}
          draft={draft}
          setDraft={setDraft}
          onBack={() => setScreen("home")}
          onSave={saveWorkout}
        />
      )}

      {screen === "history" && (
        <History sessions={sessions} onBack={() => setScreen("home")} />
      )}

      {screen === "body" && (
        <BodyEvolution
          entries={bodyEntries}
          setEntries={setBodyEntries}
          onBack={() => setScreen("home")}
          notify={notify}
        />
      )}

      {screen !== "workout" && (
        <nav className="bottom-nav">
          {tabs.map(([id, label, icon]) => (
            <button
              key={id}
              className={screen === id ? "active" : ""}
              onClick={() => setScreen(id)}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </nav>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function Home({ sessions, goals, bodyEntries, onStart, onOpenHistory, onOpenBody }) {
  const thisMonth = new Date().getMonth();
  const monthSessions = sessions.filter(
    (s) => new Date(`${s.date}T12:00:00`).getMonth() === thisMonth
  ).length;

  const latestBody = bodyEntries.at(-1);
  const lastSession = sessions.at(-1);
  const nextWorkout = useMemo(() => {
    const names = Object.keys(WORKOUTS);
    if (!lastSession) return "Lower B";
    const index = names.indexOf(lastSession.workout);
    return names[(index + 1) % names.length];
  }, [lastSession]);

  return (
    <main className="page home-page">
      <header className="hero">
        <div className="hero-orb" />
        <p className="eyebrow">Seu espaço de força</p>
        <h1>Bom treino, Flavia <span>✦</span></h1>
        <p>Hipertrofia · força · evolução constante</p>
      </header>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Hoje</p>
            <h2>Seu próximo treino</h2>
          </div>
          {lastSession && <span className="soft-pill">Último: {formatDate(lastSession.date)}</span>}
        </div>

        <WorkoutHeroCard name={nextWorkout} onStart={() => onStart(nextWorkout)} />

        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Escolha livre</p>
            <h2>Todos os treinos</h2>
          </div>
        </div>

        <div className="workout-grid">
          {Object.entries(WORKOUTS).map(([name, item]) => (
            <button
              className="mini-workout"
              key={name}
              style={{ "--accent": item.accent }}
              onClick={() => onStart(name)}
            >
              <span className="mini-icon">{item.icon}</span>
              <div>
                <strong>{name}</strong>
                <small>{item.subtitle}</small>
              </div>
              <span className="arrow">→</span>
            </button>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Sua evolução</p>
            <h2>Visão geral</h2>
          </div>
        </div>
        <div className="stats-grid">
          <StatCard label="Peso atual" value={latestBody?.weight ? `${latestBody.weight} kg` : "49,7 kg"} detail="meta: 50,5 kg" />
          <StatCard label="Treinos no mês" value={monthSessions} detail="consistência" />
          <StatCard label="Sessões totais" value={sessions.length} detail="registradas" />
          <StatCard label="Último treino" value={lastSession?.workout ?? "—"} detail={lastSession ? formatDate(lastSession.date) : "comece hoje"} />
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Objetivos</p>
            <h2>Próximos marcos</h2>
          </div>
        </div>
        <div className="goal-list">
          {goals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
            return (
              <article className="goal-card" key={goal.id}>
                <div className="goal-top">
                  <div>
                    <strong>{goal.label}</strong>
                    <small>{goal.current} → {goal.target} {goal.unit}</small>
                  </div>
                  <span>{pct}%</span>
                </div>
                <div className="goal-track"><div style={{ width: `${pct}%` }} /></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="quick-actions">
        <button onClick={onOpenHistory}>Ver histórico <span>→</span></button>
        <button onClick={onOpenBody}>Evolução corporal <span>→</span></button>
      </section>
    </main>
  );
}

function WorkoutHeroCard({ name, onStart }) {
  const workout = WORKOUTS[name];
  return (
    <article className="featured-workout" style={{ "--accent": workout.accent }}>
      <div className="featured-top">
        <span className="featured-icon">{workout.icon}</span>
        <span className="soft-pill">{workout.exercises.length} exercícios</span>
      </div>
      <h3>{name}</h3>
      <p>{workout.subtitle}</p>
      <button onClick={onStart}>Iniciar treino <span>→</span></button>
    </article>
  );
}

function StatCard({ label, value, detail }) {
  return (
    <article className="stat-card">
      <small>{label}</small>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}

function WorkoutScreen({ workoutName, draft, setDraft, onBack, onSave }) {
  const workout = WORKOUTS[workoutName];
  const totalSets = draft.exercises.reduce((sum, ex) => sum + ex.setsData.length, 0);
  const completed = draft.exercises.reduce(
    (sum, ex) => sum + ex.setsData.filter((set) => set.done).length,
    0
  );
  const progress = Math.round((completed / totalSets) * 100);

  const updateSet = (exerciseIndex, setIndex, field, value) => {
    setDraft((current) => {
      const next = structuredClone(current);
      next.exercises[exerciseIndex].setsData[setIndex][field] = value;
      return next;
    });
  };

  const updateNotes = (exerciseIndex, value) => {
    setDraft((current) => {
      const next = structuredClone(current);
      next.exercises[exerciseIndex].notes = value;
      return next;
    });
  };

  return (
    <main className="page workout-page">
      <header className="workout-header" style={{ "--accent": workout.accent }}>
        <button className="back-link" onClick={onBack}>← Voltar</button>
        <div className="workout-heading-row">
          <div>
            <p className="eyebrow">Treino em andamento</p>
            <h1>{workoutName}</h1>
            <p>{workout.subtitle}</p>
          </div>
          <input
            type="date"
            value={draft.date}
            onChange={(event) => setDraft({ ...draft, date: event.target.value })}
          />
        </div>
        <div className="progress-meta">
          <span>{completed}/{totalSets} séries</span>
          <strong>{progress}%</strong>
        </div>
        <div className="progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>
      </header>

      <section className="exercise-list">
        {draft.exercises.map((exercise, exerciseIndex) => {
          const allDone = exercise.setsData.every((set) => set.done);
          return (
            <ExerciseCard
              key={`${exercise.name}-${exerciseIndex}`}
              exercise={exercise}
              exerciseIndex={exerciseIndex}
              accent={workout.accent}
              allDone={allDone}
              updateSet={updateSet}
              updateNotes={updateNotes}
            />
          );
        })}
      </section>

      <div className="save-dock">
        <button onClick={onSave}>Salvar treino · {progress}%</button>
      </div>
    </main>
  );
}

function ExerciseCard({ exercise, exerciseIndex, accent, allDone, updateSet, updateNotes }) {
  return (
    <article className={`exercise-card ${allDone ? "complete" : ""}`} style={{ "--accent": accent }}>
      <div className="exercise-title">
        <div>
          <p className="eyebrow">{exercise.detail}</p>
          <h2>{exercise.name}</h2>
          <span>{exercise.sets} séries · {exercise.reps} reps</span>
        </div>
        <span className="completion-mark">{allDone ? "✓" : exerciseIndex + 1}</span>
      </div>

      <div className="set-header">
        <span>Série</span><span>kg</span><span>reps</span><span>feito</span><span>pausa</span>
      </div>

      {exercise.setsData.map((set, setIndex) => (
        <SetRow
          key={setIndex}
          set={set}
          setIndex={setIndex}
          accent={accent}
          onChange={(field, value) => updateSet(exerciseIndex, setIndex, field, value)}
        />
      ))}

      <textarea
        placeholder="Observações sobre execução, esforço ou carga..."
        value={exercise.notes}
        onChange={(event) => updateNotes(exerciseIndex, event.target.value)}
      />
    </article>
  );
}

function SetRow({ set, setIndex, accent, onChange }) {
  const [timerOpen, setTimerOpen] = useState(false);
  const [seconds, setSeconds] = useState(90);
  const [remaining, setRemaining] = useState(90);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          setRunning(false);
          if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalRef.current);
  }, [running]);

  const chooseTime = (value) => {
    setSeconds(value);
    setRemaining(value);
    setRunning(false);
  };

  const formatTimer = (value) =>
    `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;

  return (
    <>
      <div className={`set-row ${set.done ? "done" : ""}`} style={{ "--accent": accent }}>
        <strong>{setIndex + 1}</strong>
        <input
          inputMode="decimal"
          value={set.weight}
          onChange={(event) => onChange("weight", event.target.value)}
          aria-label={`Carga da série ${setIndex + 1}`}
        />
        <input
          inputMode="numeric"
          value={set.reps}
          onChange={(event) => onChange("reps", event.target.value)}
          aria-label={`Repetições da série ${setIndex + 1}`}
        />
        <button
          className="check-button"
          onClick={() => {
            onChange("done", !set.done);
            if (!set.done) setTimerOpen(true);
          }}
        >
          ✓
        </button>
        <button className="timer-button" onClick={() => setTimerOpen((value) => !value)}>◷</button>
      </div>
      {timerOpen && (
        <div className="timer-panel">
          <div className="timer-presets">
            {[60, 90, 120, 180].map((value) => (
              <button
                key={value}
                className={seconds === value ? "active" : ""}
                onClick={() => chooseTime(value)}
              >
                {value === 90 ? "1:30" : `${value / 60} min`}
              </button>
            ))}
          </div>
          <div className={`timer-display ${remaining <= 10 ? "urgent" : ""}`}>
            {remaining === 0 ? "Pronta ✦" : formatTimer(remaining)}
          </div>
          <div className="timer-progress">
            <div style={{ width: `${seconds ? (remaining / seconds) * 100 : 0}%` }} />
          </div>
          <div className="timer-actions">
            <button onClick={() => setRunning((value) => !value)}>
              {running ? "Pausar" : remaining === 0 ? "Reiniciar" : "Iniciar"}
            </button>
            <button onClick={() => { setRemaining(seconds); setRunning(false); }}>Resetar</button>
          </div>
        </div>
      )}
    </>
  );
}

function History({ sessions, onBack }) {
  return (
    <main className="page simple-page">
      <header className="simple-header">
        <button className="back-link" onClick={onBack}>← Voltar</button>
        <p className="eyebrow">Linha do tempo</p>
        <h1>Seu histórico</h1>
        <p>{sessions.length} sessões registradas</p>
      </header>

      <section className="timeline">
        {[...sessions].reverse().map((session) => (
          <article className="timeline-item" key={session.id}>
            <div className="timeline-dot" style={{ background: WORKOUTS[session.workout].accent }} />
            <div className="timeline-card">
              <div className="timeline-top">
                <div>
                  <small>{formatDate(session.date)}</small>
                  <h2>{session.workout}</h2>
                </div>
                <span>{WORKOUTS[session.workout].icon}</span>
              </div>
              <p>{WORKOUTS[session.workout].subtitle}</p>
              <div className="timeline-summary">
                {session.exercises.slice(0, 3).map((exercise) => {
                  const best = Math.max(
                    ...exercise.setsData.map((set) => Number(set.weight) || 0)
                  );
                  return (
                    <span key={exercise.name}>
                      {exercise.name}: {best || "—"} kg
                    </span>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
        {!sessions.length && (
          <div className="empty-state">
            <span>✦</span>
            <h2>Seu histórico começa hoje</h2>
            <p>Salve o primeiro treino para acompanhar sua evolução.</p>
          </div>
        )}
      </section>
    </main>
  );
}

function BodyEvolution({ entries, setEntries, onBack, notify }) {
  const [form, setForm] = useState({
    date: todayISO(),
    weight: "",
    bodyFat: "",
    muscle: "",
    notes: ""
  });

  const saveEntry = () => {
    if (!form.weight) {
      notify("Informe pelo menos o peso");
      return;
    }
    setEntries((current) => [...current, { ...form, id: crypto.randomUUID() }]);
    setForm({ date: todayISO(), weight: "", bodyFat: "", muscle: "", notes: "" });
    notify("Evolução corporal registrada ♡");
  };

  return (
    <main className="page simple-page">
      <header className="simple-header">
        <button className="back-link" onClick={onBack}>← Voltar</button>
        <p className="eyebrow">Acompanhe mudanças reais</p>
        <h1>Evolução corporal</h1>
        <p>Peso, composição corporal e observações.</p>
      </header>

      <section className="body-form card-surface">
        <label>Data<input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
        <div className="form-grid">
          <label>Peso (kg)<input inputMode="decimal" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} /></label>
          <label>Gordura (%)<input inputMode="decimal" value={form.bodyFat} onChange={(e) => setForm({ ...form, bodyFat: e.target.value })} /></label>
          <label>Músculo (%)<input inputMode="decimal" value={form.muscle} onChange={(e) => setForm({ ...form, muscle: e.target.value })} /></label>
        </div>
        <label>Observações<textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Energia, ciclo, sono, percepção corporal..." /></label>
        <button className="primary-button" onClick={saveEntry}>Registrar evolução</button>
      </section>

      <section className="body-history">
        <div className="section-heading">
          <div><p className="eyebrow">Registros</p><h2>Sua trajetória</h2></div>
        </div>
        {[...entries].reverse().map((entry) => (
          <article className="body-entry" key={entry.id}>
            <div><small>{formatDate(entry.date)}</small><strong>{entry.weight} kg</strong></div>
            <div><span>{entry.bodyFat ? `${entry.bodyFat}% gordura` : "—"}</span><span>{entry.muscle ? `${entry.muscle}% músculo` : "—"}</span></div>
            {entry.notes && <p>{entry.notes}</p>}
          </article>
        ))}
        {!entries.length && <p className="empty-inline">Nenhum registro corporal ainda.</p>}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
