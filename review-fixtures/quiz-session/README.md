# Quiz session fixture

This standalone module models a timed practice quiz using synthetic questions. It has no application entry point or external dependencies.

- Create a session with a question bank and a Storage-compatible object. Tests can supply a clock that returns milliseconds and a deterministic random function.
- Starting a quiz selects exactly the requested number of active questions, capped by the available supply. An empty selection returns no current question. If a saved question is unavailable after the bank changes, the session returns no current question for that slot.
- Participants receive a question's ID, prompt, and choices before grading. The answer key and explanation belong to the grading side of the fixture.
- Answers use zero-based choice indices. Entries are accepted during the time window, which ends at the deadline. Back moves one question at a time.
- Recreating a session with the same storage resumes an active attempt. Submission returns the results, clears the draft, and closes the attempt.
- Grading returns one result per attempt question and should scale linearly with bank and attempt size.
