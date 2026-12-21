import { Kbd } from "diakokit";

const SHORTCUTS = [
  { keys: ["Mod", "K"], action: "Search" },
  { keys: ["Mod", "Shift", "P"], action: "Command palette" },
  { keys: ["G", "D"], action: "Go to dashboard" },
  { keys: "?", action: "Show shortcuts" },
  { keys: "Esc", action: "Close" },
];

export default function Sheet() {
  return (
    <dl className="grid w-full max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-3 text-body">
      {SHORTCUTS.map(({ keys, action }) => (
        <div key={action} className="contents">
          <dt className="text-secondary">{action}</dt>
          <dd>
            <Kbd keys={keys} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
