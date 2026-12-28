import type { ApiEntry } from "../docs/types.ts";
import { CodeBlock } from "./code-block.tsx";
import { inlineCodeClass } from "./inline-markdown.tsx";

// On a phone each prop is a small stack (name, type, description) instead of a row to scroll sideways.
// `display: block` drops the table semantics in some browsers, hence the explicit roles.
const cell = "px-(--pad-cell-x) py-3 align-top max-sm:block max-sm:p-0";

function InterfaceTable({ entry }: { entry: Extract<ApiEntry, { kind: "interface" }> }) {
  return (
    <>
      {entry.extends.length > 0 && (
        <p className="text-body-sm text-muted">
          Also accepts every prop of{" "}
          {entry.extends.map((type) => (
            <code key={type} className={`${inlineCodeClass} wrap-anywhere`} dir="ltr">
              {type}
            </code>
          ))}
          .
        </p>
      )}
      {entry.members.length > 0 && (
        <div className="soft-x overflow-x-auto" tabIndex={0} role="region" aria-label={`${entry.name} table`}>
          <table
            role="table"
            className="w-full border-collapse text-start text-body-sm max-sm:block sm:min-w-xl"
          >
            <thead role="rowgroup" className="text-table-header text-table-header-ink max-sm:sr-only">
              <tr role="row" className="border-b border-subtle">
                <th role="columnheader" scope="col" className={`${cell} text-start`}>
                  Prop
                </th>
                <th role="columnheader" scope="col" className={`${cell} text-start`}>
                  Type
                </th>
                <th role="columnheader" scope="col" className={`${cell} text-start`}>
                  Description
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="max-sm:block">
              {entry.members.map((member) => (
                <tr
                  key={member.name}
                  role="row"
                  className="border-b border-subtle last:border-b-0 max-sm:flex max-sm:flex-col max-sm:gap-1 max-sm:py-3"
                >
                  <td role="cell" className={`${cell} sm:whitespace-nowrap`}>
                    <code className="font-mono text-code text-primary" dir="ltr">
                      {member.name}
                      {member.optional ? "?" : ""}
                    </code>
                    {!member.optional && <span className="ms-2 text-caption text-danger-ink">required</span>}
                  </td>
                  <td role="cell" className={cell}>
                    <code
                      className="font-mono text-code break-words text-brand-ink max-sm:wrap-anywhere"
                      dir="ltr"
                    >
                      {member.type}
                    </code>
                  </td>
                  <td
                    role="cell"
                    className={`${cell} text-secondary ${member.description ? "" : "max-sm:hidden"}`}
                  >
                    {member.description || "—"}
                  </td>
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
export function PropsTable({ props }: { props: { name: string; api?: ApiEntry }[] }) {
  return (
    <div className="flex flex-col gap-(--gap-section)">
      {props.map(({ name, api: entry }) => {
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
