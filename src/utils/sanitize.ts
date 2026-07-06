export interface ValidationResult {
  ok: boolean;
  value: string;
  error?: string;
}

const MAX_INPUT_LENGTH = 400;

export function sanitizeUserInput(input: string): string {
  const withoutMarkup = input.replace(/<[^>]*>/g, ' ');
  const withoutControlCharacters = Array.from(withoutMarkup)
    .map((character) => {
      const code = character.charCodeAt(0);
      return code < 32 || code === 127 ? ' ' : character;
    })
    .join('');

  return withoutControlCharacters
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_INPUT_LENGTH);
}

export function validateUserInput(input: string): ValidationResult {
  const value = sanitizeUserInput(input);

  if (value.length < 2) {
    return {
      ok: false,
      value,
      error: 'Question is too short.'
    };
  }

  if (input.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      value,
      error: 'Question is too long.'
    };
  }

  return { ok: true, value };
}
