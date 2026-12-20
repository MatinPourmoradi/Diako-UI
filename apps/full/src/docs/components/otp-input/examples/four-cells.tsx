import { OTPInput } from "diakokit";
import { useState } from "react";

export default function FourCells() {
  const [pin, setPin] = useState("");
  return (
    <div className="flex flex-col items-start gap-6">
      <OTPInput length={4} value={pin} onValueChange={setPin} aria-label="PIN" />
      <OTPInput value="AB12" onValueChange={() => {}} validation="alphanumeric" separator={false} disabled />
    </div>
  );
}
