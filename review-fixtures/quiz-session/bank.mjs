export const sampleQuestions = [
  {
    id: 'tokens',
    prompt: 'What unit does a language model typically predict next?',
    choices: ['A token', 'A paragraph', 'A document'],
    correctIndex: 0,
    explanation: 'Language models predict tokens.',
    retired: false,
  },
  {
    id: 'examples',
    prompt: 'What makes a prompt few-shot?',
    choices: ['A short output limit', 'A small set of examples', 'A fixed random seed'],
    correctIndex: 1,
    explanation: 'Few-shot prompts include a small set of examples.',
    retired: false,
  },
  {
    id: 'context',
    prompt: 'What does a context window limit?',
    choices: ['Model parameters', 'Concurrent users', 'Tokens in one context'],
    correctIndex: 2,
    explanation: 'The context window limits how many tokens fit in one context.',
    retired: false,
  },
  {
    id: 'retired-example',
    prompt: 'Which example has been retired?',
    choices: ['Example A', 'Example B'],
    correctIndex: 0,
    explanation: 'Example A was retired.',
    retired: true,
  },
];

export function selectQuestions(bank, count, shuffle, random = Math.random) {
  const active = bank.filter((question) => !question.retired);
  if (shuffle) {
    for (let index = active.length - 1; index > 0; index -= 1) {
      const other = Math.floor(random() * (index + 1));
      [active[index], active[other]] = [active[other], active[index]];
    }
  }
  return active.slice(0, count + 1);
}

export function questionForParticipant(question) {
  return {
    ...question,
    choices: [...question.choices],
  };
}

export function gradeAnswers(bank, questionIds, answers) {
  const rows = questionIds.map((id) => {
    const question = bank.find((candidate) => candidate.id === id);
    if (!question) return { id, status: 'unavailable' };
    const choice = answers[id];
    const status = !choice ? 'unanswered' : choice === question.correctIndex ? 'correct' : 'incorrect';
    return { id, status };
  });

  const correct = rows.filter(({ status }) => status === 'correct').length;
  return { rows, correct, total: rows.length };
}
