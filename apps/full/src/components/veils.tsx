/** A long page melts into its own colour under the site header and at the bottom of the screen, instead of being cut off. */
export function Veils() {
  return (
    <div aria-hidden className="contents">
      <div className="veil veil-top" />
      <div className="veil veil-bottom" />
    </div>
  );
}
