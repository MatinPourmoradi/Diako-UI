import { OTPInput, Spinner } from "diakokit";
import { useState } from "react";

export default function States() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<"idle" | "checking" | "error" | "ok">("idle");
  const check = (value: string) => {
    setState("checking");
    setTimeout(() => {
      if (value === "123456") setState("ok");
      else {
        setState("error");
        setCode("");
      }
    }, 800);
  };
  return (
    <div className="flex flex-col items-center gap-3">
      <OTPInput
        aria-label="Verification code"
        value={code}
        onValueChange={(value) => {
          setCode(value);
          if (state === "error") setState("idle");
        }}
        onComplete={check}
        invalid={state === "error"}
        disabled={state === "checking" || state === "ok"}
      />
      <p className="flex items-center gap-2 text-body-sm text-muted" aria-live="polite">
        {state === "checking" && (
          <>
            <Spinner size="sm" aria-hidden /> Checking…
          </>
        )}
        {state === "error" && <span className="text-danger-ink">That code is not right. Try again.</span>}
        {state === "ok" && <span className="text-success-ink">Verified.</span>}
        {state === "idle" && "Hint: 123456"}
      </p>
    </div>
  );
}
