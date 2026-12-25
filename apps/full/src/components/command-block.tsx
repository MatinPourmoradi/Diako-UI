import { SegmentedControl } from "diakokit";
import { MANAGERS, useManager, type Manager } from "../lib/package-manager.ts";
import { CodeBlock } from "./code-block.tsx";

const OPTIONS = MANAGERS.map((manager) => ({ value: manager, label: manager }));

/** Choosing another package manager here changes every command on the site. */
export function ManagerSwitch({ plain }: { plain?: boolean }) {
  const [manager, choose] = useManager();
  return (
    <SegmentedControl
      plain={plain}
      aria-label="Package manager"
      options={OPTIONS}
      value={manager}
      onChange={choose}
    />
  );
}

/** Goes under commands that run a package without installing it (see RUNNERS). */
export function YarnNote() {
  const [manager] = useManager();
  return manager === "yarn" ? (
    <p className="text-body-sm text-secondary">Needs Yarn 2 or newer. With Yarn 1, use the npm command.</p>
  ) : null;
}

/** Terminal lines for the visitor's package manager, with the switch in the header. */
export function CommandBlock({ code }: { code: (manager: Manager) => string }) {
  const [manager] = useManager();
  return <CodeBlock language="bash" label={<ManagerSwitch plain />} code={code(manager)} />;
}
