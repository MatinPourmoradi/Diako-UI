import { Button, useToast } from "diakokit";
import { Check, Send } from "lucide-react";
import { useState } from "react";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Async() {
  const toast = useToast();
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const [sending, setSending] = useState(false);

  const save = async () => {
    setState("saving");
    await wait(1500);
    setState("saved");
    toast.show({ status: "success", title: "Changes saved" });
    await wait(1500);
    setState("idle");
  };

  const send = async () => {
    setSending(true);
    await wait(1200);
    setSending(false);
    if (Math.random() < 0.5) toast.show({ status: "danger", title: "Could not send. Try again." });
    else toast.show({ status: "success", title: "Invite sent" });
  };

  return (
    <>
      <Button
        loading={state === "saving"}
        leadingIcon={state === "saved" ? <Check /> : undefined}
        onClick={save}
      >
        {state === "saved" ? "Saved" : "Save changes"}
      </Button>
      <Button variant="secondary" loading={sending} leadingIcon={<Send />} onClick={send}>
        Send invite
      </Button>
    </>
  );
}
