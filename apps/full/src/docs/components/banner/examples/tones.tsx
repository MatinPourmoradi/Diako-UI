import { Banner, Button } from "diakokit";
import { useState } from "react";

const TONES = ["ink", "brand", "accent", "warning", "danger"] as const;

export default function Tones() {
  const [shown, setShown] = useState<string[]>([...TONES]);
  return (
    <div className="flex w-full flex-col gap-3">
      {TONES.filter((tone) => shown.includes(tone)).map((tone) => (
        <Banner
          key={tone}
          tone={tone}
          inset
          onDismiss={() => setShown((list) => list.filter((item) => item !== tone))}
        >
          A {tone} banner for page-wide news.
        </Banner>
      ))}
      {shown.length < TONES.length && (
        <Button size="sm" variant="secondary" className="self-start" onClick={() => setShown([...TONES])}>
          Reset
        </Button>
      )}
    </div>
  );
}
