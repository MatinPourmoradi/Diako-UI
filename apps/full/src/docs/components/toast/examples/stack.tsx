import { Button, useToast } from "diakokit";
import { useState } from "react";

export default function Stack() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      onClick={() => {
        toast.show({ title: `Notification ${count}`, description: "Hover the stack to spread it out." });
        setCount((n) => n + 1);
      }}
    >
      Add a toast
    </Button>
  );
}
