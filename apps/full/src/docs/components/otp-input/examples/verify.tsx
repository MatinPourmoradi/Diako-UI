import { Button, OTPInput } from "diakokit";
import { useState } from "react";

export default function Verify() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "ready" | "invalid">("idle");
  return (
    <div className="flex flex-col items-start gap-3">
      {/* Type, paste, or let the phone fill it from SMS. Try 123456 for an invalid code. */}
      <OTPInput
        value={code}
        onValueChange={(next) => {
          setCode(next);
          setStatus("idle");
        }}
        onComplete={() => setStatus("ready")}
        invalid={status === "invalid"}
      />
      {status === "invalid" ? (
        <span className="text-body-sm text-danger-ink">That code has expired. Request a new one.</span>
      ) : (
        <span className="text-body-sm text-muted">Code sent to g•••@diako.app</span>
      )}
      {/* Never auto-submit: the user confirms. */}
      <Button
        size="sm"
        disabled={status !== "ready"}
        onClick={() => setStatus(code === "123456" ? "invalid" : "idle")}
      >
        Verify
      </Button>
    </div>
  );
}
