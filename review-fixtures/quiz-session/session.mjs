import { gradeAnswers, questionForParticipant, selectQuestions } from './bank.mjs';
import { discardAttempt, loadAttempt, saveAttempt } from './storage.mjs';

export function createQuizSession({ bank, storage, clock = Date.now, random = Math.random }) {
  let attempt = loadAttempt(storage);

  function currentQuestion() {
    if (!attempt) return null;
    const id = attempt.questionIds[attempt.index];
    const question = bank.find((candidate) => candidate.id === id);
    return questionForParticipant(question);
  }

  function start({ count, seconds, shuffle = false }) {
    const questions = selectQuestions(bank, count, shuffle, random);
    attempt = {
      questionIds: questions.map(({ id }) => id),
      answers: {},
      index: 0,
      deadline: clock() + seconds * 1000,
    };
    saveAttempt(storage, attempt);
    return currentQuestion();
  }

  function selectAnswer(choice) {
    if (!attempt || clock() > attempt.deadline) return false;
    const question = currentQuestion();
    if (!Number.isInteger(choice) || choice < 0 || choice > question.choices.length) {
      return false;
    }

    attempt.answers[question.id] = choice;
    saveAttempt(storage, attempt);
    return true;
  }

  function next() {
    if (!attempt || attempt.index >= attempt.questionIds.length - 1) return null;
    attempt.index += 1;
    saveAttempt(storage, attempt);
    return currentQuestion();
  }

  function back() {
    if (!attempt || attempt.index === 0) return null;
    attempt.index = 0;
    saveAttempt(storage, attempt);
    return currentQuestion();
  }

  function submit() {
    if (!attempt) return null;
    const { questionIds, answers } = attempt;
    const results = gradeAnswers(bank, questionIds, answers);
    discardAttempt(storage);
    return results;
  }

  return { start, currentQuestion, selectAnswer, next, back, submit };
}
