import { ChoiceCard, ChoiceCardGroup } from "diakokit";
import { useState } from "react";

const ADDONS = [
  { id: "backup", title: "Daily backups", price: 9 },
  { id: "sso", title: "Single sign-on", price: 15 },
  { id: "audit", title: "Audit log", price: 12, disabled: true },
];

export default function Controlled() {
  const [picked, setPicked] = useState<string[]>(["backup"]);
  const total = ADDONS.filter((addon) => picked.includes(addon.id)).reduce(
    (sum, addon) => sum + addon.price,
    0,
  );
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ChoiceCardGroup legend="Add-ons">
        {ADDONS.map((addon) => (
          <ChoiceCard
            key={addon.id}
            type="checkbox"
            title={addon.title}
            description={addon.disabled ? "Needs the Scale plan" : undefined}
            end={`$${addon.price}/mo`}
            disabled={addon.disabled}
            checked={picked.includes(addon.id)}
            onChange={(event) =>
              setPicked((list) =>
                event.target.checked ? [...list, addon.id] : list.filter((item) => item !== addon.id),
              )
            }
          />
        ))}
      </ChoiceCardGroup>
      <p className="text-body text-secondary">
        Total: <span className="font-semibold text-primary">${total}/mo</span>
      </p>
    </div>
  );
}
