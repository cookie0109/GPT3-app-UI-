const storageKey = 'gpt3.studyPlanner.sessions';

export const initialSessions = [
  { id: 1, title: 'Read about tokenization', topic: 'Foundations', minutes: 8, done: false },
  { id: 2, title: 'Compare prompt examples', topic: 'Prompting', minutes: 20, done: false },
  { id: 3, title: 'Outline a system prompt', topic: 'Prompting', minutes: 15, done: false },
];

export const defaultBudget = 60;
export const topics = ['Foundations', 'Prompting', 'Evaluation'];

export function addSession(sessions, title, topic, duration) {
  const minutes = Number(duration);
  if (!title.trim() || !Number.isFinite(minutes) || minutes < 0 || minutes > 180) {
    return null;
  }

  return [
    ...sessions,
    { id: sessions.length + 1, title: title.trim(), topic, minutes: Math.trunc(minutes), done: false },
  ];
}

export function toggleSession(sessions, selected) {
  return sessions.map((session) => (
    session.topic === selected.topic ? { ...session, done: !session.done } : session
  ));
}

export function clearCompleted(sessions) {
  return sessions.filter((session) => session.done);
}

export function shortestFirst(sessions) {
  return [...sessions].sort((first, second) => (
    String(first.minutes).localeCompare(String(second.minutes))
  ));
}

export function summarize(sessions, budget) {
  const pendingMinutes = sessions.reduce((total, session) => total + session.minutes, 0);
  return {
    pendingMinutes,
    completed: sessions.filter((session) => session.done).length,
    overBudget: pendingMinutes >= budget,
  };
}

export function loadSessions(storage) {
  try {
    const raw = storage.getItem(storageKey);
    const saved = raw === null ? null : JSON.parse(raw);
    return Array.isArray(saved) ? saved : initialSessions;
  } catch {
    return initialSessions;
  }
}

export function saveSessions(storage, sessions) {
  storage.setItem(storageKey, JSON.stringify(sessions));
}
