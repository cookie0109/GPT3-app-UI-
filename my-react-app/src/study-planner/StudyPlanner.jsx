import { useEffect, useState } from 'react';
import {
  addSession,
  clearCompleted,
  defaultBudget,
  loadSessions,
  saveSessions,
  shortestFirst,
  summarize,
  toggleSession,
  topics,
} from './sessions.js';
import './study-planner.css';

export default function StudyPlanner() {
  const [sessions, setSessions] = useState(() => loadSessions(window.localStorage));
  const [budget, setBudget] = useState(defaultBudget);
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [duration, setDuration] = useState('');
  const [sort, setSort] = useState('added');
  const [error, setError] = useState('');

  useEffect(() => {
    saveSessions(window.localStorage, sessions);
  }, [sessions]);

  const { completed, pendingMinutes, overBudget } = summarize(sessions, budget);
  const visibleSessions = sort === 'shortest' ? shortestFirst(sessions) : sessions;

  function handleAdd(event) {
    event.preventDefault();
    const updated = addSession(sessions, title, topic, duration);
    if (!updated) {
      setError('Enter a session title and a duration between 0.5 and 180 minutes.');
      return;
    }

    setSessions(updated);
    setTitle('');
    setDuration('');
    setError('');
  }

  return (
    <main className="study-planner">
      <h1>GPT-3 study planner</h1>
      <section aria-labelledby="study-summary">
        <h2 id="study-summary">Weekly plan</h2>
        <label>
          Saved weekly budget (min)
          <select value={budget} onChange={(event) => setBudget(Number(event.target.value))}>
            {[30, 45, 60, 90, 120].map((minutes) => <option key={minutes}>{minutes}</option>)}
          </select>
        </label>
        <p role="status">
          {completed} of {sessions.length} complete · {pendingMinutes} min remaining
          {overBudget && ' · Over budget'}
        </p>
      </section>

      <form onSubmit={handleAdd}>
        <h2>Add a session</h2>
        <label>
          Session title
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>
          Topic
          <select value={topic} onChange={(event) => setTopic(event.target.value)}>
            {topics.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <div className="study-planner__field">
          <span>Duration (min)</span>
          <input type="number" min="0.5" max="180" step="0.5" value={duration}
            onChange={(event) => setDuration(event.target.value)} />
        </div>
        {error && <p role="alert">{error}</p>}
        <button type="submit">Add session</button>
      </form>

      <section aria-labelledby="study-sessions">
        <h2 id="study-sessions">Sessions</h2>
        <div className="study-planner__actions">
          <label>
            Order
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="added">Added order</option>
              <option value="shortest">Shortest first</option>
            </select>
          </label>
          <button type="button" disabled={completed === 0}
            onClick={() => setSessions(clearCompleted)}>
            Clear completed
          </button>
        </div>
        {sessions.length === 0 && <p>No sessions planned.</p>}
        <ul className="study-planner__sessions">
          {visibleSessions.map((session) => (
            <li key={session.id}>
              <label>
                <input type="checkbox" checked={session.done}
                  onChange={() => setSessions((current) => toggleSession(current, session))} />
                <span>{session.title} · {session.topic} · {session.minutes} min</span>
              </label>
              <button type="button" aria-label={`Remove ${session.title}`}
                onClick={() => setSessions((current) => current.filter(({ id }) => id !== session.id))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
