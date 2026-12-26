let scrolledAt = Number.NEGATIVE_INFINITY;

if (typeof window !== "undefined")
  window.addEventListener("scroll", () => void (scrolledAt = performance.now()), { passive: true });

/** Whether the page moved in the last `ms`. */
export const scrolledWithin = (ms: number) => performance.now() - scrolledAt < ms;
