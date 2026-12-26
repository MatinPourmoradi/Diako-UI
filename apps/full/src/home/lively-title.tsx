import { prefersReducedMotion } from "diakokit";
import { useEffect, useRef } from "react";

const REACH = 190;
const LIFT = 26;

interface LivelyTitleProps {
  text: string;
  className: string;
  as?: "h1" | "h2";
}

/** A headline whose letters make way for the pointer. Writes styles directly, so nothing re-renders. */
export function LivelyTitle({ text, className, as: Heading = "h1" }: LivelyTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = ref.current;
    const area = title?.parentElement;
    if (!title || !area || prefersReducedMotion()) return;
    const letters = [...title.querySelectorAll<HTMLElement>("[data-letter]")];
    let frame = 0;
    let at = { x: 0, y: 0 };
    /** Once per frame, and everything is read before anything is written. */
    const part = () => {
      frame = 0;
      const box = title.getBoundingClientRect();
      const places = letters.map((letter) => ({
        letter,
        x: box.left + letter.offsetLeft + letter.offsetWidth / 2,
        y: box.top + letter.offsetTop + letter.offsetHeight / 2,
      }));
      for (const { letter, x, y } of places) {
        const [dx, dy] = [x - at.x, y - at.y];
        const far = Math.hypot(dx, dy) || 1;
        const pull = Math.max(0, 1 - far / REACH) ** 2 * LIFT;
        letter.style.translate = `${((dx / far) * pull).toFixed(1)}px ${((dy / far) * pull).toFixed(1)}px`;
        letter.style.rotate = `${((dx / far) * pull * 0.5).toFixed(1)}deg`;
      }
    };
    const move = (event: PointerEvent) => {
      // A pressed pointer is dragging the page, which has the frame to itself.
      if (event.pointerType !== "mouse" || event.buttons) return;
      at = { x: event.clientX, y: event.clientY };
      frame ||= requestAnimationFrame(part);
    };
    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const letter of letters) {
        letter.style.translate = "";
        letter.style.rotate = "";
      }
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", rest);
    };
  }, [text]);

  return (
    <Heading ref={ref} aria-label={text} dir="ltr" className={`relative ${className}`}>
      {text.split(" ").map((word, index) => (
        <span key={index} aria-hidden>
          {index > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {[...word].map((letter, at) => (
              <span
                key={at}
                data-letter
                className="inline-block transition-[translate,rotate] duration-(--duration-slower) ease-expo"
              >
                {letter}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Heading>
  );
}
