import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Avatar } from "./avatar.tsx";
import { Button } from "./button.tsx";
import { IconButton } from "./icon-button.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    placeholder: "Add a comment…",
    label: "Add a comment",
    sendLabel: "Send",
    attachLabel: "Attach file",
  },
  fa: {
    placeholder: "نظر خود را بنویسید…",
    label: "افزودن نظر",
    sendLabel: "ارسال",
    attachLabel: "پیوست فایل",
  },
};

export interface CommentProps {
  author: { name: string; src?: string };
  /** Formatted time ("2 hours ago"). */
  time: string;
  /** ISO timestamp for <time datetime>. */
  dateTime?: string;
  children: ReactNode;
  /** Small actions under the text: Reply, and Edit / Delete on your own comments (Button variant="link" size="sm"). */
  actions?: ReactNode;
  /** Reply Comments, shown indented under this one. One level only: replies get no replies. */
  replies?: ReactNode;
  className?: string;
}

export interface CommentComposerProps {
  /** Receives the trimmed text. Return a promise for the sending state; a rejection shows its message and keeps the text. */
  onSubmit: (text: string) => void | Promise<void>;
  placeholder?: string;
  /** Accessible name of the field. Default "Add a comment". */
  label?: string;
  /** Shows an attach button that calls this. */
  onAttach?: () => void;
  sendLabel?: string;
  attachLabel?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * A discussion entry as an article: avatar, author, time, text and actions, with replies indented one
 * level. Render a thread as a list of Comments (ul/li or a stack).
 */
export function Comment({ author, time, dateTime, children, actions, replies, className }: CommentProps) {
  return (
    <article className={cn("grid grid-cols-[auto_minmax(0,1fr)] gap-x-3", className)}>
      <Avatar name={author.name} src={author.src} size="sm" aria-hidden />
      <div className="min-w-0">
        <header className="flex flex-wrap items-baseline gap-x-2 text-body-sm">
          <b className="font-semibold text-primary">{author.name}</b>
          <time dateTime={dateTime} className="text-caption text-muted">
            {time}
          </time>
        </header>
        <div className="mt-1 text-body-sm break-words whitespace-pre-line text-secondary">{children}</div>
        {actions && <div className="mt-2 flex flex-wrap items-center gap-3 text-[13px]">{actions}</div>}
        {replies && <div className="mt-4 grid gap-4">{replies}</div>}
      </div>
    </article>
  );
}

/**
 * The box that adds a comment: a labelled textarea that grows with its text, an optional attach button
 * and Send at inline-end. ⌘/Ctrl+Enter sends.
 */
export function CommentComposer({
  onSubmit,
  placeholder,
  label,
  onAttach,
  sendLabel,
  attachLabel,
  disabled = false,
  className,
}: CommentComposerProps) {
  const texts = useText(TEXT);
  placeholder ??= texts.placeholder;
  label ??= texts.label;
  sendLabel ??= texts.sendLabel;
  attachLabel ??= texts.attachLabel;
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const errorId = useId();
  const empty = text.trim() === "";

  const send = async () => {
    if (empty || sending || disabled) return;
    setSending(true);
    setError(undefined);
    try {
      await onSubmit(text.trim());
      setText("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      setSending(false);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      void send();
    }
  };

  return (
    <div className={cn("grid gap-1.5", className)}>
      <div
        className={cn(
          // As round as its Send button plus the space around it, or as a card where that is rounder.
          "grid rounded-[max(var(--radius-card),min(calc(var(--radius-control)+0.5625rem),1.5625rem))] border border-field-line bg-field transition-[border-color,box-shadow] duration-(--duration-fast)",
          "focus-within:border-field-line-focus focus-within:shadow-focus",
          error && "border-field-line-invalid",
          disabled && "opacity-(--opacity-disabled)",
        )}
      >
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          disabled={disabled}
          readOnly={sending}
          rows={2}
          className="field-sizing-content max-h-60 min-h-16 resize-none bg-transparent px-4 pt-3 text-body-sm text-primary outline-none placeholder:text-field-placeholder"
        />
        <div className="flex items-center justify-end gap-2 p-2">
          {onAttach && (
            <IconButton
              size="sm"
              variant="ghost"
              aria-label={attachLabel}
              onClick={onAttach}
              disabled={disabled || sending}
              className="me-auto"
              icon={
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />
                </svg>
              }
            />
          )}
          <Button size="sm" onClick={send} loading={sending} disabled={disabled || empty}>
            {sendLabel}
          </Button>
        </div>
      </div>
      {error && (
        <p id={errorId} role="alert" className="m-0 animate-rise-in text-caption text-danger-ink">
          {error}
        </p>
      )}
    </div>
  );
}
