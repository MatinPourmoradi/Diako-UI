import { prefersReducedMotion } from "diakokit";
import { WORLD_H, WORLD_W, worldsFrom, type Placement } from "./layout.ts";

interface Vector {
  x: number;
  y: number;
}
interface Item {
  element: HTMLElement;
  place: Placement;
  /** How many worlds this tile is shifted by, so it sits as near the camera as it can. */
  kx: number;
  ky: number;
}

/** The largest tile; the world must exceed the screen by this much for the wrap to stay out of sight. */
const MAX_TILE = { w: 740, h: 560 };
const FOLLOW = 9;

/**
 * An endless plane without copies: every tile exists once and jumps by a whole world when that brings it
 * nearer the camera, always off screen. The plane itself moves with one transform per frame.
 */
export class Camera {
  #plane: HTMLElement | null = null;
  readonly #items = new Map<string, Item>();
  #now: Vector;
  #goal: Vector;
  #scale = 1;
  #frame = 0;
  #last = 0;
  #onRest: () => void = () => {};

  constructor(start: Vector) {
    this.#goal = { ...start };
    this.#now = { ...start };
  }

  /** `still`: the page is already on screen, so the camera must not glide in. */
  attach(plane: HTMLElement, onRest: () => void, still: boolean) {
    this.#plane = plane;
    this.#onRest = onRest;
    this.resize();
    if (!still && !prefersReducedMotion()) this.#now = { x: this.#goal.x - 260, y: this.#goal.y + 200 };
    this.#wake();
    return () => {
      cancelAnimationFrame(this.#frame);
      this.#frame = 0;
      this.#plane = null;
    };
  }

  add(id: string, element: HTMLElement, place: Placement) {
    this.#items.set(id, { element, place, kx: Number.NaN, ky: Number.NaN });
    return () => void this.#items.delete(id);
  }

  resize() {
    const small = window.innerWidth < 640 ? 0.5 : 1;
    this.#scale = Math.max(
      small,
      window.innerWidth / (WORLD_W - MAX_TILE.w),
      window.innerHeight / (WORLD_H - MAX_TILE.h),
    );
    this.#wake();
  }

  /** Moves by screen pixels. */
  pan(dx: number, dy: number) {
    this.#goal.x += dx / this.#scale;
    this.#goal.y += dy / this.#scale;
    this.#wake();
  }

  /** Flies to a tile by the shortest way round. */
  flyTo(id: string) {
    const item = this.#items.get(id);
    if (!item) return false;
    const { place } = item;
    const near = (goal: number, at: number, size: number) => goal + Math.round((at - goal) / size) * size;
    this.#goal = {
      x: near(place.x + place.w / 2, this.#goal.x, WORLD_W),
      y: near(place.y + place.h / 2, this.#goal.y, WORLD_H),
    };
    this.#wake();
    return true;
  }

  /** The tile in the middle of the screen. */
  nearest(): string | undefined {
    let best: { id: string; distance: number } | undefined;
    for (const [id, { place, kx, ky }] of this.#items) {
      const dx = Math.abs(place.x + place.w / 2 + kx * WORLD_W - this.#goal.x);
      const dy = Math.abs(place.y + place.h / 2 + ky * WORLD_H - this.#goal.y);
      const distance = Math.hypot(Math.max(0, dx - place.w / 2), Math.max(0, dy - place.h / 2));
      if (!best || distance < best.distance) best = { id, distance };
    }
    return best?.id;
  }

  #wake() {
    if (this.#frame || !this.#plane) return;
    this.#last = performance.now();
    this.#frame = requestAnimationFrame(this.#tick);
  }

  readonly #tick = (time: number) => {
    const plane = this.#plane;
    if (!plane) return;
    const dt = Math.min(0.05, Math.max(0.001, (time - this.#last) / 1000));
    this.#last = time;
    const k = prefersReducedMotion() ? 1 : 1 - Math.exp(-FOLLOW * dt);
    this.#now.x += (this.#goal.x - this.#now.x) * k;
    this.#now.y += (this.#goal.y - this.#now.y) * k;
    const rest = Math.hypot(this.#goal.x - this.#now.x, this.#goal.y - this.#now.y) < 0.3;
    if (rest) this.#now = { ...this.#goal };

    const s = this.#scale;
    let x = window.innerWidth / 2 - this.#now.x * s;
    let y = window.innerHeight / 2 - this.#now.y * s;
    // Whole pixels at rest, so text is sharp.
    if (rest) [x, y] = [Math.round(x), Math.round(y)];
    plane.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;

    for (const item of this.#items.values()) {
      const { place } = item;
      const { kx, ky } = worldsFrom(place, this.#now);
      if (kx === item.kx && ky === item.ky) continue;
      item.kx = kx;
      item.ky = ky;
      item.element.style.left = `${place.x + kx * WORLD_W}px`;
      item.element.style.top = `${place.y + ky * WORLD_H}px`;
    }

    this.#frame = 0;
    if (rest) this.#onRest();
    else this.#frame = requestAnimationFrame(this.#tick);
  };
}
