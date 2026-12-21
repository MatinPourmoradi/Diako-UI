# Motion and micro-interactions

People use a panel for hours a day. Motion in Diako exists to make each action feel answered and each state change easy to follow, and it must cost almost nothing. This file is the contract: where any other document disagrees with it, this file wins.

## The three classes

| Class | When | Duration | Easing | Examples |
|---|---|---|---|---|
| **Feedback** | Answers a pointer or key, immediately | `duration-micro` (press) to `duration-fast` (hover, focus) | `ease-standard` | press scale, icon nudge, ring darkens, row hover |
| **State** | A control or surface changes state | `duration-base` to `duration-slow` | `ease-expo` for anything that slides, `ease-spring` for small pops, `ease-enter` / `ease-exit` for popups and overlays | check draws, switch thumb, sliding thumb, tab indicator, menu open, modal |
| **Entrance** | Content appears for the first time in a view | `duration-slower`, staggered by `stagger-step` (or `stagger-dense` for dots and bars) | `ease-expo` | tiles rise, figure counts up, arc draws, bars grow, dots fill |

Two values are fixed for the whole system: **press** is always `scale-press` over `duration-micro`, and every **sliding selection indicator** (Tabs, SlideToggle, Sidebar pill, FloatingRail disc) moves with `duration-slow` + `ease-expo`.

## Rules

1. **Animate only `transform` and `opacity`** (plus colour: `color`, `background-color`, `border-color`, `stroke`, `fill`, and `stroke-dashoffset` on small SVG arcs and check marks). Never animate `width`, `height`, `inline-size`, `block-size`, `top`, `left`, `inset`, `margin`, `padding`, `box-shadow`, `filter`, `backdrop-filter` or `border-radius`. Size changes use `scale`; position changes use `translate`. Bars and fills that show a value are full-size elements scaled with `scaleX` / `scaleY` from a direction-aware `transform-origin`.

   **Exceptions: exactly three layout animations.** Each runs once, on a user action, on one element at a time:
   1. *Disclosure:* Accordion and Collapsible panels animate their height through Base UI's `--accordion-panel-height` / `--collapsible-panel-height` (`duration-base`, `ease-standard`).
   2. *Dismissal:* a dismissed Alert or Banner first fades out (`duration-fast`), then its `.hl-collapse` wrapper closes with `grid-template-rows: 1fr → 0fr` (`duration-base`), then the element is removed. Fade first, so the collapse moves only empty space.
   3. *Sidebar collapse:* the Sidebar animates `inline-size` between `sidebar-width` and `sidebar-width-collapsed` (`duration-slow`, `ease-standard`). The main column reflows once per toggle; nothing else animates during it.
2. **Hover never resizes.** Hover changes a fill or colour, or nudges an inner icon by `travel-xs`. Interactive Tiles and Cards may lift with `translateY`. Two documented exceptions scale on hover, both small free-standing round targets with nothing around them to push: the ScaleRating disc and the Slider thumb, to `scale-hover`.
3. **CSS first.** Every feedback and state interaction in this system is a CSS transition or keyframe in `components.css` and needs no JavaScript. Ship them as CSS (Tailwind `transition-*` utilities, data-attribute and ARIA variants).
4. **Popups use Base UI's lifecycle.** Base UI sets `[data-starting-style]` on the first frame after mount and `[data-ending-style]` while closing, keeps the element mounted until its transition ends, and marks the settled states with `[data-open]` / `[data-closed]`. Write enter and exit as **transitions** keyed on those two attributes (a transition can be interrupted midway; a keyframe cannot) and use `var(--transform-origin)` so menus grow from their trigger. Base UI sets no `data-state` attribute.
5. **GSAP for four things only:** the magnetic pull of `CtaButton`, figure count-up, the glide of a shared selection indicator that CSS cannot express (FloatingRail disc, Sidebar pill), and page-enter orchestration when CSS stagger is not enough. Load it lazily: `const { gsap } = await import("gsap")` inside the hook, after first paint. No ScrollSmoother, no ScrollTrigger scrubbing, no SplitText on body copy, no smooth-scroll libraries. Tabs use Base UI's `Tabs.Indicator` and a CSS transition, not GSAP.
6. **Entrances run once.** One shared `IntersectionObserver` (`threshold: 0.2`, no bottom margin, or the last element of a page could never enter) sets `data-reveal` and then unobserves. Never re-trigger on scroll back.
7. **Stagger caps.** `stagger-step` staggers at most 12 siblings (tiles, cards, rows); the rest appear with the twelfth. `stagger-dense` staggers marks (DotMatrix dots, WaveBars bars) and caps at 60. Charts with many bars (BarChart, ChartCard) do not stagger: all bars grow together. No more than ~30 elements animating in the same frame.
8. **Loops only while something is happening.** A looping animation is allowed only while a loading or live state is active, and stops the moment that state ends. The complete list: Spinner (`.hl-spinner`, while loading); typing dots (`.hl-dots`, while generating or streaming); Skeleton shimmer (while loading); indeterminate ProgressRing (while loading); StatusDot `--pulse` (only with `data-live="true"`). The unread-dot ping runs three times and stops, so it is not a loop. Nothing else loops: no idle pulses, no drifting patterns, no blinking carets drawn in CSS (inputs use the native caret, tinted with `caret-color`).
9. **No permanent `will-change`.** Let the browser promote during the animation. If a GSAP tween needs it, set it in `onStart` and clear it in `onComplete`.
10. **Tables and long lists do not animate rows.** Row hover is a colour change only. Virtualised lists never stagger.
11. **Hover motion is gated** by `@media (hover: hover)`, so touch devices skip it.
12. **Reduced motion:** under `prefers-reduced-motion: reduce` every transition and keyframe collapses to an instant state change, count-ups show the final value, typing shows the full text, and the allowed loops stop (a static Spinner ring stays visible). In GSAP use `gsap.matchMedia()` and create tweens only inside `(prefers-reduced-motion: no-preference)`. Base UI waits for transitions to end before unmounting; with transitions removed it unmounts immediately.
13. **Never block input.** Controls are clickable from the first frame of their entrance; overlays accept input while they animate in; nothing waits for an animation to finish except a destructive confirm.
14. **Budget check:** on a mid-range laptop with 4× CPU throttling in Chrome DevTools, a dashboard load holds 60fps with no long task over 50ms caused by animation code. Motion JavaScript (GSAP core + hooks) stays under 30 kB gzipped and off the critical path.

## Direction

`--hl-dir` is `1` on `:root` and `-1` under `[dir="rtl"]`. Every horizontal offset multiplies by it: `translateX(calc(var(--travel-sm) * var(--hl-dir)))`. In GSAP read it once per tween: `const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1`. Fills scaled with `scaleX` take `transform-origin: left` in LTR and `right` in RTL. Vertical motion and rotation do not change.

## Micro-interaction catalogue

Each row is one interaction. "Trigger → motion" is the whole spec; tokens are the values. "CSS" means it needs no JavaScript beyond setting a state attribute, and `components.css` carries a reference rule for it unless the row says "no reference rule".

| Component | Trigger → motion | Tokens | How |
|---|---|---|---|
| Button, CtaButton, Chip, Pagination item, NavItem, TopNav link, SegmentedControl item | press → scale to `scale-press` and back | `scale-press`, `duration-micro` | CSS |
| Button with trailing icon, Link with arrow | hover → icon moves `travel-xs` toward inline-end | `travel-xs`, `duration-fast`, `ease-expo` | CSS |
| CtaButton | hover → arrow disc slides `travel-sm` toward inline-end; optional magnetic pull ≤ 6px (`pointer: fine` only), released with spring | `travel-sm`, `duration-base`, `ease-expo`, `ease-spring` | CSS (+ GSAP `quickTo` for magnetic) |
| RingButton `turn` | hover → plus rotates 90° | `duration-base`, `ease-expo` | CSS |
| RingButton `tilt` | hover → arrow moves `travel-xs` along its diagonal | `travel-xs` | CSS |
| RingButton `ring` (bell) | hover → swings once, pivot at the top | `duration-slower` | CSS keyframe, 1 iteration |
| Unread dot | on mount → pings 3 times, then rests | `ease-expo` | CSS keyframe, 3 iterations |
| Sidebar NavItem, SideTabs, Menu item | hover → leading icon moves `travel-xs` toward inline-end | `travel-xs`, `duration-fast` | CSS |
| Tabs indicator | selection changes → the underline / pill glides to the new tab | `duration-slow`, `ease-expo` | Base UI `Tabs.Indicator` + CSS transition on `transform` |
| Sidebar active pill, FloatingRail selected disc | selection changes → the indicator glides to the new item | `duration-slow`, `ease-expo` | `useSharedIndicator` (one indicator element, `translate` + `scaleX`) |
| SlideToggle | selection changes → thumb slides; labels cross-fade colour | `duration-slow`, `ease-expo`, `duration-base` | CSS (`--_i` index) |
| Checkbox | check → box pops, the tick draws itself 40ms later | `scale-pop`, `duration-base`, `ease-spring`, `ease-expo` | CSS |
| Radio | select → dot scales from 0 | `duration-base`, `ease-spring` | CSS |
| Switch | press → thumb widens; toggle → thumb travels with a small overshoot | `duration-micro`, `duration-base`, `ease-spring` | CSS |
| Input, Select, OTP cell | focus → border colour and focus ring fade in | `duration-fast` | CSS |
| FormField error | invalid → message fades in and rises `travel-sm`; the field does not shake | `travel-sm`, `duration-base`, `ease-expo` | CSS |
| Badge count, delta badge | mount or value change → pop | `scale-pop`, `duration-slow`, `ease-spring` | CSS keyframe |
| StatTile / Figure, StatCard | first view → number counts up; delta badge pops after. Value change → counts from the old value, slower so the digits read as ticking | first view `duration-slower`, `ease-expo`; change `duration-slower` × 1.5, `ease-standard` | `useCountUp` (GSAP on a number, written to `textContent`; `tabular-nums` keeps width stable) |
| StatTile period change | value cross-fades | `duration-fast` out, `duration-base` in | CSS, no reference rule (render old and new value stacked during the swap) |
| ScaleRating | hover → disc to `scale-hover` (exception, rule 2); select → disc turns `selected-bg`, dot pops | `scale-hover`, `ease-spring` | CSS |
| Slider thumb | hover → `scale-hover` (exception, rule 2) | `scale-hover`, `duration-fast`, `ease-spring` | CSS |
| DashPager | page changes → dot stretches to a dash by `scaleX` | `duration-base`, `ease-expo` | CSS |
| Progress | value changes → fill scales with `scaleX(value / 100)` from inline-start | `duration-slow`, `ease-standard` | CSS |
| RankList | first view → share bars scale in from inline-start, staggered | `duration-slow`, `stagger-step` | CSS |
| Stepper | step completes → connector fills with `scaleX` from inline-start | `duration-slow` | CSS |
| Tile `--interactive`, NotchCard | hover → lifts `travel-sm`; press → 0.99 | `travel-sm`, `duration-base`, `ease-expo` | CSS |
| Card `--interactive` | hover → lifts `travel-xs` | `travel-xs`, `duration-base` | CSS |
| AvatarGroup | hover an avatar → rises `travel-xs` | `travel-xs`, `duration-fast` | CSS |
| BentoGrid | first view → tiles rise `travel-lg` and fade, staggered | `travel-lg`, `stagger-step`, `duration-slower`, `ease-expo` | CSS (`[data-reveal]` + `--i`) |
| EmptyState | first view → rises `travel-md` and fades | `travel-md`, `duration-base` | CSS |
| OrbitGauge, RingStack, ProgressRing, Gauge | first view → arc draws from 0; later → eases to the new value | `duration-slower`, `ease-expo` | CSS (`stroke-dashoffset`) |
| WaveBars | first view → bars grow from the midline, staggered; hover → colour only | `stagger-dense`, `duration-slower` | CSS (`scaleY`) |
| BarChart, ChartCard bars | first view → all bars grow together from the baseline | `duration-slower`, `ease-expo` | CSS (`scaleY`) |
| DotMatrix | first view → dots scale in, staggered, max 60 | `stagger-dense`, `duration-slow` | CSS |
| LineChart, ChartCard line, Sparkline | first view → line draws left to right | `duration-slower`, `ease-standard` | CSS `stroke-dashoffset` with `pathLength="1"` |
| MilestoneTrack | first view → stems grow up, flags fade, `stagger-step` × 2 apart | `duration-base` | CSS |
| HeroBand | once per session → greeting types at 24ms per character; the prompt then uses the native caret (`caret-color: brand`) | — | `useTypeOnce` (no library) |
| DateDisc | at midnight → old number moves up `travel-sm` and fades, new one rises in | `duration-base` | CSS, no reference rule (same stacked swap as StatTile) |
| DropdownMenu, Popover, HoverCard, Select list, DatePicker, NotificationPanel | open → scale 0.96 → 1 and fade from `--transform-origin`; close → fade, faster | `duration-base`, `ease-enter`, `duration-fast`, `ease-exit` | CSS on `data-starting-style` / `data-ending-style` |
| Tooltip | open → fade and shift `travel-sm` from its side | `travel-sm`, `duration-fast` | CSS on `data-starting-style` / `data-ending-style` + `data-side` |
| Modal, ConfirmDialog, CommandPalette | open → scrim fades; dialog scales 0.96 → 1 and fades; close → 0.98 and fade | `duration-slow`, `ease-enter`, `duration-base`, `ease-exit` | CSS on `data-starting-style` / `data-ending-style` |
| Drawer | open → slides from its edge (x × `--hl-dir`); close → back, faster | `duration-slow`, `ease-enter`, `duration-base`, `ease-exit` | CSS on `data-starting-style` / `data-ending-style` |
| BottomSheet | open → rises from the bottom; swipe down dismisses | `duration-slow`, `ease-enter` | Base UI Drawer + CSS |
| Toast | in → rises `travel-md` and fades; out → fades | `travel-md`, `duration-base`, `duration-fast` | CSS on `data-starting-style` / `data-ending-style` |
| Accordion | toggle → chevron rotates 180°; panel height animates (exception 1) | `duration-base`, `ease-standard` | CSS on `--accordion-panel-height` |
| Alert, Banner | dismiss → fade, then collapse (exception 2), then remove | `duration-fast`, `duration-base` | CSS (`.hl-collapse[data-dismissing]`) |
| Sidebar | collapse / expand → width animates (exception 3) | `duration-slow`, `ease-standard` | CSS |
| PromoTile | dismiss → scale 0.96 and fade, then remove; the pattern never moves | `duration-base` | CSS |
| OnboardingChecklist | step done → check pops; all done → card fades out and a Toast confirms | `ease-spring`, `duration-base` | CSS |
| Skeleton | while loading → shimmer (allowed loop) | 1.4s linear | CSS |
| Spinner, typing dots, indeterminate ProgressRing | while loading or generating → spin / bounce (allowed loops) | 0.7s / 1s | CSS |
| StatusDot `--pulse` | while `data-live="true"` → pulse (allowed loop) | 1.6s | CSS |
| CopyButton | copied → icon swaps to a check with a pop for 2s | `scale-pop` | CSS (`data-copied`) + a 2s timer |
| KanbanCard | drag → 2° tilt and `shadow-popover` (set once at drag start, not animated) | — | dnd-kit |

## Hooks (`lib/motion.ts`)

```ts
motionTokens()                                                 // reads --duration-*, --ease-* from :root once and caches them
useReveal(ref, { once = true })                                // shared IntersectionObserver → sets data-reveal; children carry --i
useCountUp(ref, value, { duration = 0.6, format })             // lazy GSAP; writes textContent; final value immediately under reduced motion
useMagnetic(ref, { strength = 0.25, max = 6 })                 // lazy GSAP quickTo on pointermove; pointer: fine only; resets with back.out(1.7)
useSharedIndicator(listRef, activeIndex)                       // one indicator element: returns translate + scaleX styles; expo.out over duration-slow
useTypeOnce(ref, text, { key, cps = 40 })                      // sessionStorage key; skips under reduced motion
```

All refs are `React.RefObject<HTMLElement | null>`. Easing map for GSAP: `ease-standard` → `power2.out`, `ease-enter` → `power3.out`, `ease-exit` → `power2.in`, `ease-expo` → `expo.out`, `ease-spring` → `back.out(1.7)`.

## What Diako does not do

Parallax; scroll-jacking or smooth-scroll; background gradients or patterns that drift; blur or glass transitions; shaking fields on error; icons that bounce or pulse while idle; hover effects that move or resize neighbouring layout; page transitions longer than `duration-base`; animating a table's rows; confetti.
