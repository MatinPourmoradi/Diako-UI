/** The Diako mark: three bento tiles that make a D, drawn in tokens so it follows the theme. public/favicon.svg repeats it. */
export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={className}>
      <rect x="5" y="6" width="23" height="52" rx="8" className="fill-inverse" />
      <path
        d="M38 6h3a18 18 0 0 1 18 18 6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z"
        className="fill-brand"
      />
      <path
        d="M38 34h15a6 6 0 0 1 6 6 18 18 0 0 1-18 18h-3a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z"
        className="fill-accent"
      />
    </svg>
  );
}

/** GitHub's mark; lucide no longer ships brand icons. */
export function GitHubIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.1-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

/** Figma's mark as an outline. */
export function FigmaIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M12 2H8.5a3.5 3.5 0 0 0 0 7H12zM12 2h3.5a3.5 3.5 0 0 1 0 7H12zM12 9H8.5a3.5 3.5 0 0 0 0 7H12zM12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0zM12 16H8.5a3.5 3.5 0 1 0 3.5 3.5z" />
    </svg>
  );
}
