import { startTransition, useEffect, useState } from "react";
import { scrolledWithin } from "./scrolling.ts";

/** Near the screen: one is built per frame. The rest: one at a time, while nobody scrolls. */
const soon = new Set<() => void>();
const later = new Set<() => void>();
/** This long without scrolling counts as a rest; between two of the rest there is a breath (ms). */
const REST_MS = 200;
const BREATH_MS = 30;
let frame = 0;
let timer = 0;

function buildOne(from: Set<() => void>) {
  const [first] = from;
  if (!first) return;
  from.delete(first);
  startTransition(first);
}

function onFrame() {
  buildOne(soon);
  frame = soon.size ? requestAnimationFrame(onFrame) : 0;
}

function onRest() {
  const moving = soon.size > 0 || scrolledWithin(REST_MS);
  if (!moving) buildOne(later);
  timer = later.size ? window.setTimeout(onRest, moving ? REST_MS : BREATH_MS) : 0;
}

/**
 * Whether a tile's component is there yet. All of them get built shortly after the page opens and then stay, so
 * scrolling the wall only moves what is ready; the style sheet keeps what is off screen from being drawn.
 */
export function useBuilt(wanted: boolean, near: boolean) {
  const [built, setBuilt] = useState(false);
  useEffect(() => {
    if (!wanted || built) return;
    const line = near ? soon : later;
    const build = () => setBuilt(true);
    line.add(build);
    if (near) frame ||= requestAnimationFrame(onFrame);
    else timer ||= window.setTimeout(onRest, REST_MS);
    return () => void line.delete(build);
  }, [wanted, near, built]);
  return built;
}
