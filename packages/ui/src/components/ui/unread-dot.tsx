/**
 * The unread dot at the top inline-end corner of a round button. It pings three times when it appears, then
 * rests (not a loop). Its halo matches the ground behind the button: set --icon-button-dot-halo.
 */
export function UnreadDot() {
  return (
    <span
      aria-hidden
      className={
        "absolute inset-e-1.5 top-1.5 size-2 rounded-full bg-brand " +
        "ring-2 ring-[var(--icon-button-dot-halo,var(--bg-surface))] " +
        "after:absolute after:inset-0 after:animate-ping-thrice after:rounded-full after:bg-brand"
      }
    />
  );
}
