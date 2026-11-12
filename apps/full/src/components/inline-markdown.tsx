const INLINE_CODE = /(`[^`]+`)/g;

export const inlineCodeClass = "rounded-check bg-code-fill px-1 py-0.5 font-mono text-code text-on-code";

/** Renders spec text, where `backticks` mark token, class and prop names. */
export function InlineMarkdown({ text }: { text: string }) {
  return (
    <>
      {text.split(INLINE_CODE).map((part, index) =>
        part.length > 2 && part.startsWith("`") && part.endsWith("`") ? (
          <code key={index} className={inlineCodeClass} dir="ltr">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}
