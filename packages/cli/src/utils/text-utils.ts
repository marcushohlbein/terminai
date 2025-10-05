const WHITESPACE_REGEX = /\s/;
const WORD_CHAR_UNICODE_REGEX = /[\w\p{L}\p{N}]/u;
const PUNCTUATION_REGEX = /[\p{P}\p{S}]/u;

export const toCodePoints = (str: string): string[] => Array.from(str);

export const getCodePointLength = (str: string): number =>
  toCodePoints(str).length;

export const sliceCodePoints = (
  str: string,
  start: number,
  end?: number
): string => {
  const codePoints = toCodePoints(str);
  return codePoints.slice(start, end).join("");
};

export const isWordChar = (char: string | undefined): boolean => {
  if (char === undefined) {
    return false;
  }
  return WORD_CHAR_UNICODE_REGEX.test(char);
};

export const isPunctuation = (char: string | undefined): boolean => {
  if (char === undefined) {
    return false;
  }

  return PUNCTUATION_REGEX.test(char);
};

export { WHITESPACE_REGEX, WORD_CHAR_UNICODE_REGEX };
