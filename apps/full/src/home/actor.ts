/** Thrown inside a script when the visitor leaves the tile; the runner swallows it. */
export class Stopped extends Error {}

type Target = Element | string | null | undefined;
interface Point {
  x: number;
  y: number;
}

/** Events the actor sends look like a mouse to React and to the components' own window listeners. */
const pointer = (type: string, at: Point, init: PointerEventInit = {}) =>
  new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    composed: true,
    pointerId: 1,
    pointerType: "mouse",
    isPrimary: true,
    clientX: at.x,
    clientY: at.y,
    ...init,
  });

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Works a real component the way a visitor would: a small cursor glides over the tile and sends genuine
 * pointer, click and input events, so what plays is the component itself and never a recording.
 */
export class Actor {
  readonly #root: HTMLElement;
  readonly #cursor: HTMLElement;
  readonly #signal: AbortSignal;
  #at: Point;
  #over: Element | null = null;
  #dragging = false;

  constructor(root: HTMLElement, cursor: HTMLElement, signal: AbortSignal) {
    this.#root = root;
    this.#cursor = cursor;
    this.#signal = signal;
    const box = root.getBoundingClientRect();
    this.#at = { x: box.right - box.width * 0.12, y: box.bottom - box.height * 0.1 };
    this.#draw();
    cursor.dataset.on = "";
    signal.addEventListener("abort", () => this.#leave(), { once: true });
  }

  find(target: Target, index = 0): Element {
    const found =
      typeof target === "string" ? [...this.#root.querySelectorAll(target)].at(index) : (target ?? undefined);
    if (!found) throw new Error(`Nothing in the tile matches ${String(target)}`);
    return found;
  }

  wait(ms: number): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.#signal.aborted) return reject(new Stopped());
      const stop = () => {
        clearTimeout(timer);
        reject(new Stopped());
      };
      const timer = setTimeout(() => {
        this.#signal.removeEventListener("abort", stop);
        resolve();
      }, ms);
      this.#signal.addEventListener("abort", stop, { once: true });
    });
  }

  /** Glides to the middle of a target, or to a share of its box. */
  async to(target: Target, index = 0, share: Point = { x: 0.5, y: 0.5 }) {
    const element = this.find(target, index);
    await this.#glide(() => {
      const box = element.getBoundingClientRect();
      return { x: box.left + box.width * share.x, y: box.top + box.height * share.y };
    });
    this.#enter(element);
  }

  async click(target: Target, index = 0) {
    await this.to(target, index);
    const element = this.find(target, index);
    // Menus and selects open on mousedown, everything else on click: send all of it, in a mouse's order.
    this.#mouse(element, "pointerdown", "mousedown");
    await this.#press();
    this.#mouse(element, "pointerup", "mouseup");
    if (element instanceof HTMLElement) element.click();
    await this.wait(420);
  }

  /** Runs along a line inside the target, reporting every position (chart tooltips, magnetic pull). */
  async trace(target: Target, from: Point, to: Point, ms: number) {
    const element = this.find(target);
    await this.to(element, 0, from);
    const box = element.getBoundingClientRect();
    await this.#animate(ms, (t) => {
      this.#at = {
        x: box.left + box.width * (from.x + (to.x - from.x) * t),
        y: box.top + box.height * (from.y + (to.y - from.y) * t),
      };
      this.#draw();
      element.dispatchEvent(pointer("pointermove", this.#at));
    });
  }

  /** Visits several elements in turn, resting on each. */
  async tour(targets: Element[], rest: number) {
    for (const element of targets) {
      await this.to(element);
      await this.wait(rest);
    }
  }

  async drag(target: Target, to: Target, share: Point) {
    await this.to(target);
    const element = this.find(target);
    this.#cursor.dataset.pressed = "";
    this.#dragging = true;
    element.dispatchEvent(pointer("pointerdown", this.#at, { button: 0, buttons: 1 }));
    await this.wait(160);
    const goal = this.find(to);
    await this.#glide(
      () => {
        const box = goal.getBoundingClientRect();
        return { x: box.left + box.width * share.x, y: box.top + box.height * share.y };
      },
      () => window.dispatchEvent(pointer("pointermove", this.#at, { buttons: 1 })),
      1.6,
    );
    await this.wait(260);
    this.#dragging = false;
    window.dispatchEvent(pointer("pointerup", this.#at));
    delete this.#cursor.dataset.pressed;
    await this.wait(500);
  }

  /** Types into an input, one key at a time. */
  async type(target: Target, text: string, pace = 110) {
    const input = this.find(target);
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return;
    for (const key of text) {
      this.#set(input, input.value + key);
      await this.wait(pace);
    }
  }

  /** Puts a value in an input at once (one-character cells, range inputs). */
  fill(target: Target, value: string, index = 0) {
    const input = this.find(target, index);
    if (input instanceof HTMLInputElement) this.#set(input, value);
  }

  key(target: Target, key: string) {
    this.find(target).dispatchEvent(
      new KeyboardEvent("keydown", { key, code: key, bubbles: true, cancelable: true }),
    );
  }

  /** Moves a slider's thumb through native range input steps. */
  async slide(target: Target, to: number, ms = 900) {
    const input = this.find(target);
    if (!(input instanceof HTMLInputElement)) return;
    const thumb = input.parentElement ?? input;
    await this.to(thumb);
    this.#cursor.dataset.pressed = "";
    const from = Number(input.value);
    await this.#animate(ms, (t) => {
      this.#set(input, String(Math.round(from + (to - from) * ease(t))));
      const box = thumb.getBoundingClientRect();
      this.#at = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      this.#draw();
    });
    delete this.#cursor.dataset.pressed;
    await this.wait(300);
  }

  #set(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
    const kind = input instanceof HTMLInputElement ? HTMLInputElement : HTMLTextAreaElement;
    Object.getOwnPropertyDescriptor(kind.prototype, "value")?.set?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    if (input.type === "range") input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  #mouse(element: Element, pointerType: string, mouseType: string) {
    const down = mouseType === "mousedown";
    element.dispatchEvent(pointer(pointerType, this.#at, { button: 0, buttons: down ? 1 : 0 }));
    element.dispatchEvent(
      new MouseEvent(mouseType, {
        bubbles: true,
        cancelable: true,
        button: 0,
        buttons: down ? 1 : 0,
        detail: 1,
        clientX: this.#at.x,
        clientY: this.#at.y,
      }),
    );
  }

  async #press() {
    this.#cursor.dataset.pressed = "";
    await this.wait(130);
    delete this.#cursor.dataset.pressed;
  }

  #enter(element: Element) {
    if (this.#over === element) return;
    const from = this.#over ?? this.#root;
    const place = { bubbles: true, clientX: this.#at.x, clientY: this.#at.y };
    this.#over?.dispatchEvent(pointer("pointerout", this.#at, { relatedTarget: element }));
    this.#over?.dispatchEvent(new MouseEvent("mouseout", { ...place, relatedTarget: element }));
    element.dispatchEvent(pointer("pointerover", this.#at, { relatedTarget: from }));
    element.dispatchEvent(new MouseEvent("mouseover", { ...place, relatedTarget: from }));
    element.dispatchEvent(new MouseEvent("mousemove", place));
    this.#cross(this.#over, element);
    this.#over = element;
  }

  /** Enter and leave do not bubble; components that listen for them natively get one per element crossed. */
  #cross(from: Element | null, to: Element | null) {
    const at = { clientX: this.#at.x, clientY: this.#at.y };
    for (let el = from; el && el !== this.#root && !el.contains(to); el = el.parentElement)
      el.dispatchEvent(new MouseEvent("mouseleave", { ...at, relatedTarget: to }));
    for (let el = to; el && el !== this.#root && !el.contains(from); el = el.parentElement)
      el.dispatchEvent(new MouseEvent("mouseenter", { ...at, relatedTarget: from }));
  }

  #leave() {
    delete this.#cursor.dataset.on;
    delete this.#cursor.dataset.pressed;
    if (this.#dragging) window.dispatchEvent(pointer("pointercancel", this.#at));
    this.#over?.dispatchEvent(pointer("pointerout", this.#at, { relatedTarget: document.body }));
    this.#cross(this.#over, null);
  }

  async #glide(goal: () => Point, onStep?: () => void, slower = 1) {
    const from = this.#at;
    const end = goal();
    const ms = Math.min(900, Math.max(260, Math.hypot(end.x - from.x, end.y - from.y) * 1.5)) * slower;
    await this.#animate(ms, (t) => {
      const to = goal();
      const k = ease(t);
      this.#at = { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
      this.#draw();
      onStep?.();
    });
  }

  #animate(ms: number, step: (t: number) => void): Promise<void> {
    return new Promise((resolve, reject) => {
      const start = performance.now();
      const frame = (now: number) => {
        if (this.#signal.aborted) return reject(new Stopped());
        const t = Math.min(1, Math.max(0, (now - start) / ms));
        step(t);
        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  /** The cursor lives in the tile, which the canvas may scale; screen distances are scaled back. */
  #draw() {
    const frame = this.#cursor.parentElement ?? this.#root;
    const box = frame.getBoundingClientRect();
    const scale = box.width / frame.offsetWidth || 1;
    this.#cursor.style.translate = `${(this.#at.x - box.left) / scale}px ${(this.#at.y - box.top) / scale}px`;
  }
}
