const draftKey = 'codenerve.sandbox.quiz';
const schemaVersion = 1;

export function saveAttempt(storage, attempt) {
  storage.setItem(draftKey, JSON.stringify({ schemaVersion, attempt }));
}

export function loadAttempt(storage) {
  try {
    const record = JSON.parse(storage.getItem(`${draftKey}.${schemaVersion}`));
    return record?.schemaVersion === schemaVersion ? record.attempt : null;
  } catch {
    return null;
  }
}

export function discardAttempt(storage) {
  storage.removeItem(draftKey);
}
