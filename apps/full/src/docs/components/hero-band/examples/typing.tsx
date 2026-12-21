import { Button, HeroBand } from "diakokit";
import { useState } from "react";

const GREETING = "Welcome back, Arman";

export default function Typing() {
  const [run, setRun] = useState(0);
  const typeAgain = () => {
    // Docs only: forget that this greeting was typed this session, then remount the band.
    sessionStorage.removeItem(`diako-typed:hero:${GREETING}`);
    setRun((value) => value + 1);
  };
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <HeroBand key={run} className="w-full" date={new Date()} greeting={GREETING} />
      <Button variant="secondary" size="sm" onClick={typeAgain}>
        Type again
      </Button>
    </div>
  );
}
