/** True while focus is in something the reader types into, where a bare letter must stay a letter. */
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/**
 * The pressed key is `key`. On a non-Latin layout Ctrl+K reports the letter of that layout (Persian "ن"), so
 * Latin letters are then matched by their place on the keyboard instead.
 */
function matchesKey(event: KeyboardEvent, key: string): boolean {
  // Browsers' autofill dispatches keydown events that carry no key.
  if (!event.key) return false;
  if (event.key.toLowerCase() === key) return true;
  const nonLatin = event.key.length === 1 && event.key.charCodeAt(0) > 127;
  return nonLatin && /^[a-z]$/.test(key) && event.code === `Key${key.toUpperCase()}`;
}

/**
 * Whether a keydown is `shortcut`, written like Kbd's keys: ["Mod", "K"] is ⌘K or Ctrl+K, ["Ctrl", "K"] only
 * Ctrl+K, ["/"] the bare key. A shortcut without a modifier is ignored while the reader types in a field.
 */
export function matchesShortcut(event: KeyboardEvent, shortcut: string[]): boolean {
  const key = shortcut.at(-1)?.toLowerCase();
  if (!key || !matchesKey(event, key)) return false;
  const has = (...names: string[]) => shortcut.slice(0, -1).some((part) => names.includes(part));
  const mod = has("Mod");
  const ctrl = has("Ctrl", "⌃");
  const meta = has("⌘", "Cmd", "Meta");
  if (mod ? !event.metaKey && !event.ctrlKey : event.ctrlKey !== ctrl || event.metaKey !== meta) return false;
  if (event.altKey !== has("Alt", "⌥")) return false;
  // Shift is part of typing some keys ("?"), so it only has to match when it was asked for or with a chord.
  if (event.shiftKey !== has("Shift", "⇧") && (mod || ctrl || meta || has("Shift", "⇧"))) return false;
  return mod || ctrl || meta || !isTyping(event.target);
}
