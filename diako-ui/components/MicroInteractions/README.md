# MicroInteractions

A live gallery of Diako's micro-interactions: every one is small, fast, tied to a user action, and built from transform and opacity only.

**When to use.** Reference for implementation. Hover, press and toggle each sample; the full specification and performance budget are in `MOTION.md`.

**Anatomy.** `data-mi` on RingButton (`turn`, `tilt`, `ring`); `.hl-cta__disc`; `.hl-check__box` path draw; `.hl-switch__track::after` squash; `.hl-slide::before` thumb; `.hl-dash-pager`; `.hl-scale__btn`; `[data-reveal]` + `--i` entrance; `.hl-btn__dot::after` ping

**Variants and sizes.** Three classes of motion: feedback (≤ 140ms, on press/hover), state (220–360ms, a control changing), entrance (600ms, once per view).

**States.** All hover motion is behind `(hover: hover)`; everything is removed under `prefers-reduced-motion: reduce`, leaving instant state changes.

**Tokens.** `duration-micro`, `duration-fast`, `duration-base`, `duration-slow`, `duration-slower`, `stagger-step`, `ease-standard`, `ease-expo`, `ease-spring`, `travel-xs…lg`, `scale-press`, `scale-hover`, `scale-pop`

**Direction (LTR / RTL).** Every horizontal offset is multiplied by `--hl-dir` (1 in LTR, −1 in RTL).

**Accessibility.** Motion never carries meaning alone, never delays input, never loops while idle (the unread ping runs three times, then stops).

**Don't.** No animation of width, height, top, left, margin, box-shadow, filter or blur outside the three documented layout animations. No parallax, no scroll-jacking, no loops while idle.

**React API.** `useReveal`, `useCountUp`, `useMagnetic`, `useSharedIndicator`, `useTypeOnce` — props in `index.d.ts`. The consumer provides content (labels, icons, data) and handlers; the component owns layout, states and tokens. Markup and class names in `preview.html` are the reference to port.
