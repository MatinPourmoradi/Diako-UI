import { api } from "../docs/generated/props.generated.ts";
import type { ApiEntry } from "../docs/types.ts";
import { CodeBlock } from "./code-block.tsx";
import { inlineCodeClass } from "./inline-markdown.tsx";

/** A component's props come from `<Name>Props`; hooks and helpers from their own declaration. */
const findApi = (name: string): ApiEntry | undefined => api[`${name}Props`] ?? api[name];

const cell = "px-(--pad-cell-x) py-3 align-top";

function InterfaceTable({ entry }: { entry: Extract<ApiEntry, { kind: "interface" }> }) {
  return (
    <>
      {entry.extends.length > 0 && (
        <p className="text-body-sm text-muted">
          Also accepts every prop of{" "}
          {entry.extends.map((type) => (
            <code key={type} className={inlineCodeClass} dir="ltr">
              {type}
            </code>
          ))}
          .
        </p>
      )}
      {entry.members.length > 0 && (
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${entry.name} table`}>
          <table className="w-full min-w-xl border-collapse text-start text-body-sm">
            <thead className="text-table-header text-table-header-ink">
              <tr className="border-b border-subtle">
                <th scope="col" className={`${cell} text-start`}>
                  Prop
                </th>
                <th scope="col" className={`${cell} text-start`}>
                  Type
                </th>
                <th scope="col" className={`${cell} text-start`}>
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {entry.members.map((member) => (
                <tr key={member.name} className="border-b border-subtle last:border-b-0">
                  <td className={`${cell} whitespace-nowrap`}>
                    <code className="font-mono text-code text-primary" dir="ltr">
                      {member.name}
                      {member.optional ? "?" : ""}
                    </code>
                    {!member.optional && <span className="ms-2 text-caption text-danger-ink">required</span>}
                  </td>
                  <td className={cell}>
                    <code className="font-mono text-code break-words text-brand-ink" dir="ltr">
                      {member.type}
                    </code>
                  </td>
                  <td className={`${cell} text-secondary`}>{member.description || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/** Props tables generated from diako-ui/index.d.ts, one per exported name of the component. */
export function PropsTable({ names }: { names: string[] }) {
  return (
    <div className="flex flex-col gap-(--gap-section)">
      {names.map((name) => {
        const entry = findApi(name);
        return (
          <div key={name} className="flex flex-col gap-3">
            <h3 className="font-mono text-h4 text-primary" dir="ltr">
              {name}
            </h3>
            {!entry && <p className="text-body-sm text-muted">No contract in index.d.ts.</p>}
            {entry?.kind === "interface" && <InterfaceTable entry={entry} />}
            {entry?.kind === "function" && (
              <>
                {entry.description && <p className="text-body-sm text-secondary">{entry.description}</p>}
                <CodeBlock code={entry.signature} language="ts" />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
