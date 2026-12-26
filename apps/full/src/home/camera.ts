import { prefersReducedMotion } from "diakokit";
import { centre, DESK, PHONE, PHONE_QUERY, worldsFrom, type Places, type World } from "./layout.ts";

interface Vector {
  x: number;
  y: number;
}
interface Item {
  element: HTMLElement;
  places: Places;
  /** How many worlds this tile is shifted by, so it sits as near the camera as it can. */
  kx: number;
  ky: number;
}

const FOLLOW = 9;
/** The plane steps back a little while it is held. */
const HELD = 0.97;

/**
 * An endless plane without copies: every tile exists once and jumps by a whole world when that brings it
 * nearer the camera, always off screen. The plane itself moves with one transform per frame.
 */
export class Camera {
  #plane: HTMLElement | null = null;
  readonly #items = new Map<string, Item>();
  readonly #start: { desk: Vector; phone: Vector };
  #kind: keyof Places = "desk";
  #world: World = DESK;
  #now: Vector;
  #goal: Vector;
  #scale = 1;
  #grip = 1;
  #gripGoal = 1;
  #frame = 0;
  #last = 0;
  #onRest: () => void = () => {};

  constructor(start: { desk: Vector; phone: Vector }) {
    this.#start = start;
    this.#goal = { ...start.desk };
    this.#now = { ...start.desk };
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

  add(id: string, element: HTMLElement, places: Places) {
    this.#items.set(id, { element, places, kx: Number.NaN, ky: Number.NaN });
    return () => void this.#items.delete(id);
  }

  resize() {
    const kind = window.matchMedia(PHONE_QUERY).matches ? "phone" : "desk";
    if (kind !== this.#kind) {
      // The other arrangement has everything elsewhere, so it opens at its own start.
      this.#kind = kind;
      this.#world = kind === "phone" ? PHONE : DESK;
      this.#goal = { ...this.#start[kind] };
      this.#now = { ...this.#goal };
      for (const item of this.#items.values()) item.kx = item.ky = Number.NaN;
    }
    const { w, h, scale, tile } = this.#world;
    this.#scale = Math.max(scale, window.innerWidth / (w - tile.w), window.innerHeight / (h - tile.h));
    this.#wake();
  }

  /** Part of the plane's own transform: shrinking every tile by itself would cost an animation per tile. */
  hold(held: boolean) {
    this.#gripGoal = held && !prefersReducedMotion() ? HELD : 1;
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
    const { x, y } = centre(item.places[this.#kind]);
    const near = (goal: number, at: number, size: number) => goal + Math.round((at - goal) / size) * size;
    this.#goal = {
      x: near(x, this.#goal.x, this.#world.w),
      y: near(y, this.#goal.y, this.#world.h),
    };
    this.#wake();
    return true;
  }

  /** The tile in the middle of the screen. */
  nearest(): string | undefined {
    let best: { id: string; distance: number } | undefined;
    for (const [id, { places, kx, ky }] of this.#items) {
      const place = places[this.#kind];
      const dx = Math.abs(place.x + place.w / 2 + kx * this.#world.w - this.#goal.x);
      const dy = Math.abs(place.y + place.h / 2 + ky * this.#world.h - this.#goal.y);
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
    this.#grip += (this.#gripGoal - this.#grip) * k;
    const rest =
      Math.hypot(this.#goal.x - this.#now.x, this.#goal.y - this.#now.y) < 0.3 &&
      Math.abs(this.#gripGoal - this.#grip) < 0.0005;
    if (rest) {
      this.#now = { ...this.#goal };
      this.#grip = this.#gripGoal;
    }

    const s = this.#scale * this.#grip;
    let x = window.innerWidth / 2 - this.#now.x * s;
    let y = window.innerHeight / 2 - this.#now.y * s;
    // Whole pixels at rest, so text is sharp.
    if (rest) [x, y] = [Math.round(x), Math.round(y)];
    plane.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;

    for (const item of this.#items.values()) {
      const place = item.places[this.#kind];
      const { kx, ky } = worldsFrom(place, this.#now, this.#world);
      if (kx === item.kx && ky === item.ky) continue;
      item.kx = kx;
      item.ky = ky;
      item.element.style.left = `${place.x + kx * this.#world.w}px`;
      item.element.style.top = `${place.y + ky * this.#world.h}px`;
    }

    this.#frame = 0;
    if (rest) this.#onRest();
    else this.#frame = requestAnimationFrame(this.#tick);
  };
}
