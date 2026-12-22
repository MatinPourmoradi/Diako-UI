import { Badge, Button, CopyButton, CtaButton, prefersReducedMotion, useReveal } from "diakokit";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";
import { CREATE_COMMAND } from "../site.ts";
import { HeroFloats } from "./hero-floats.tsx";

const scrollToStart = () =>
  document.getElementById("start")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });

export function Hero({ componentCount }: { componentCount: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <section className="home-glow relative isolate overflow-hidden rounded-tile bg-tile-quiet px-(--pad-tile) py-16">
      <div
        ref={ref}
        data-reveal="pending"
        className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
      >
        <Badge tone="accent">React 19 · Tailwind CSS v4 · MIT</Badge>
        <h1 className="text-display-xl text-balance text-primary">Build panels people enjoy using</h1>
        <p className="max-w-xl text-body-lg text-pretty [unicode-bidi:plaintext] text-secondary">
          {componentCount} components with their own look and motion, from the first button to the full
          dashboard. Everything below is live, so try it.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <CtaButton size="lg" magnetic render={<Link to="/components/button" />}>
            Browse components
          </CtaButton>
          <Button
            size="lg"
            variant="soft"
            trailingIcon={<ArrowRight className="rtl:-scale-x-100" />}
            onClick={scrollToStart}
          >
            Get started
          </Button>
        </div>
        <CopyButton showValue value={CREATE_COMMAND} label="Copy command" />
      </div>
      <HeroFloats />
    </section>
  );
}
