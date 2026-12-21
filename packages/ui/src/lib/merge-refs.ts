import type { Ref, RefCallback } from "react";

/** One ref callback that feeds several refs (e.g. the consumer's ref and an internal one). */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  return (node) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref !== "function") {
        if (ref) ref.current = node;
        return () => {
          if (ref) ref.current = null;
        };
      }
      // React 19: a ref callback may return its own cleanup; without one it is called with null.
      const cleanup = ref(node);
      return typeof cleanup === "function" ? cleanup : () => void ref(null);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  };
}
