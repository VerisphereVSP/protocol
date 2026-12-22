// protocol/src/text.ts
// What the PostRegistry accepts as claim text, from the December 2026 contracts on.
//
// The registry refuses characters a reader cannot see, and spaces other than the ordinary ones: two texts that
// look the same would otherwise be two different claims (core/src/PostRegistry.sol, _rejectInvisible). Text that
// comes from a web page, a PDF or a language model often carries them — a no-break space before a unit, a narrow
// space inside a number, a zero-width joiner — and the transaction would revert with InvalidCharacter.
//
// toRegistryText() turns such text into what the registry accepts: space-like characters become an ordinary
// space, and characters that show nothing are removed. Everything visible is left exactly as it is. It is safe to
// apply before the upgrade as well: the result is ordinary text for either version of the contract.

// Shown as a gap: replaced by one ASCII space.
const SPACE_LIKE = /[\u0085\u00A0\u2000-\u200A\u2028\u2029\u202F\u205F\u2800\u3000]/g;

// Shown as nothing: removed. C0 controls other than tab, LF and CR; DEL; the remaining C1 controls; soft hyphen;
// combining grapheme joiner; Arabic letter mark; Hangul fillers; Mongolian selectors and vowel separator;
// zero-width and direction marks; bidi embeddings, overrides and isolates; word joiner and invisible operators;
// variation selectors; byte-order mark; annotation marks; the tag block and the variation-selector supplement.
const INVISIBLE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u0080-\u0084\u0086-\u009F\u00AD\u034F\u061C\u115F\u1160\u180B-\u180F\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF9-\uFFFB]|\uDB40[\uDC00-\uDFFF]|[\uDB41-\uDB43][\uDC00-\uDFFF]/g;

/** Claim text as the PostRegistry accepts it: no invisible characters, only ordinary spaces. */
export function toRegistryText(text: string): string {
  return text.replace(SPACE_LIKE, " ").replace(INVISIBLE, "");
}

/** True when the registry would accept the text's characters as they are. */
export function isRegistryText(text: string): boolean {
  return toRegistryText(text) === text;
}
