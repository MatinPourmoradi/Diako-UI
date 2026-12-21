import { Rating } from "diakokit";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function CustomShape() {
  const [value, setValue] = useState(7);
  return (
    <Rating
      max={10}
      tone="danger"
      icon={<Heart />}
      value={value}
      onValueChange={setValue}
      aria-label="How much do you love it"
      starLabel={(n) => `${n} of 10`}
      label={`${value} / 10`}
    />
  );
}
