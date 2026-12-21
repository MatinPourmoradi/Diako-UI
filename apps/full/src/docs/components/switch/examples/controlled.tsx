import { Switch, useToast } from "diakokit";
import { useState } from "react";

export default function Controlled() {
  const toast = useToast();
  const [on, setOn] = useState(true);
  return (
    <Switch
      checked={on}
      onCheckedChange={(value) => {
        setOn(value);
        toast.show({ title: value ? "Weekly digest on" : "Weekly digest off" });
      }}
      label="Weekly digest"
      description={on ? "Sent every Monday at 9:00." : "You will not get the summary email."}
    />
  );
}
