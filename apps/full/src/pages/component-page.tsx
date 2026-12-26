import { DocPage } from "../components/doc-page.tsx";
import { SegmentedControl, SlideToggle } from "diakokit";
import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { CodeBlock } from "../components/code-block.tsx";
import { CommandBlock, YarnNote } from "../components/command-block.tsx";
import { DocSection } from "../components/doc-section.tsx";
import { InlineMarkdown, inlineCodeClass } from "../components/inline-markdown.tsx";
import { PageHeader } from "../components/page-header.tsx";
import { Preview } from "../components/preview.tsx";
import { PropsTable } from "../components/props-table.tsx";
import { useDoc, warmLink } from "../docs/catalog.ts";
import { COMMANDS, RUNNERS } from "../lib/package-manager.ts";
import { useHydrated } from "../lib/use-hydrated.ts";
import type { ComponentData } from "../docs/component-data.server.ts";
import type { ComponentDoc, DocExample } from "../docs/types.ts";

function SpecText({ text }: { text: string | undefined }) {
  return text ? (
    <p className="text-body text-secondary">
      <InlineMarkdown text={text} />
    </p>
  ) : null;
}

const VIEWS = [
  { value: "preview", label: "Preview" },
  { value: "code", label: "Code" },
] as const;

/** Like HeroUI: the live example first, its code one switch away. */
function Example({ example }: { example: DocExample }) {
  const { Component, fresh } = example;
  const hydrated = useHydrated();
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("preview");
  const toggle = (
    <SlideToggle aria-label={`${example.title}: view`} options={VIEWS} value={view} onValueChange={setView} />
  );
  return (
    <div className="flex flex-col gap-3">
      {example.description && (
        <p className="text-body text-secondary">
          <InlineMarkdown text={example.description} />
        </p>
      )}
      {view === "preview" ? (
        <Preview start={toggle}>{(hydrated || !fresh) && <Component />}</Preview>
      ) : (
        <div className="flex min-w-0 flex-col overflow-hidden rounded-card border border-subtle">
          <div className="flex items-center border-b border-subtle bg-tile-quiet p-2">{toggle}</div>
          <div className="*:rounded-none">
            <CodeBlock code={example.code} />
          </div>
        </div>
      )}
    </div>
  );
}

/** Every example is its own section, so "On this page" lists them all. */
function ExampleSection({ example, id }: { example: DocExample; id?: string }) {
  return (
    <DocSection id={id} title={example.title}>
      <Example example={example} />
    </DocSection>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 ps-5 text-body text-secondary">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function FileList({ files }: { files: string[] }) {
  return (
    <List
      items={files.map((file) => (
        <code className={inlineCodeClass} dir="ltr">
          src/diakokit/{file}
        </code>
      ))}
    />
  );
}

/** Generated from the import graph (scripts/build-registry.ts): nothing here is written by hand. */
function Installation({ install }: { install: ComponentData["install"] }) {
  const { urls, imports, files, coreFiles, dependencies } = install;
  const [method, setMethod] = useState<"package" | "copy">("package");
  if (!urls.length) return null;
  return (
    <DocSection
      id="installation"
      title="Installation"
      description={
        method === "package"
          ? "Install the package and import from this component's own entry point; your bundle gets only what you import."
          : "Copies the source into src/diakokit/ of your project. The first component also brings in diakokit core; anything it builds on comes along too."
      }
    >
      <SegmentedControl
        aria-label="Installation method"
        value={method}
        onChange={setMethod}
        options={[
          { value: "package", label: "Package" },
          { value: "copy", label: "Copy the source" },
        ]}
        className="self-start"
      />
      {method === "package" ? (
        <>
          <CommandBlock
            code={(manager) =>
              `${COMMANDS[manager].add} diakokit${dependencies.includes("gsap") ? " gsap" : ""}`
            }
          />
          <CodeBlock code={imports} language="tsx" label="Import" />
          <p className="text-body text-secondary">
            Needs React 19 and Tailwind CSS v4. Once per project, put{" "}
            <code className={inlineCodeClass}>@import "diakokit/globals.css";</code> in your main CSS file in
            place of <code className={inlineCodeClass}>@import "tailwindcss";</code>.
            {dependencies.includes("gsap") && (
              <> This component animates with GSAP, so the command adds that too.</>
            )}
          </p>
        </>
      ) : (
        <CopyInstall urls={urls} files={files} coreFiles={coreFiles} dependencies={dependencies} />
      )}
    </DocSection>
  );
}

function CopyInstall({
  urls,
  files,
  coreFiles,
  dependencies,
}: {
  urls: string[];
  files: string[];
  coreFiles: string[];
  dependencies: string[];
}) {
  return (
    <>
      <CommandBlock
        code={(manager) => urls.map((url) => `${RUNNERS[manager]} shadcn@latest add ${url}`).join("\n")}
      />
      <YarnNote />
      <details className="rounded-card border border-subtle">
        <summary className="cursor-pointer rounded-card px-4 py-3 text-label text-primary outline-none focus-visible:shadow-focus">
          Manual installation
        </summary>
        <div className="flex flex-col gap-4 border-t border-subtle px-4 py-4">
          <p className="text-body text-secondary">1. DiakoKit core, once per project:</p>
          <FileList files={coreFiles} />
          <p className="text-body text-secondary">2. This component and the components it uses:</p>
          <FileList files={files} />
          <p className="text-body text-secondary">3. Its packages:</p>
          <CommandBlock code={(manager) => [COMMANDS[manager].add, ...dependencies].join(" ")} />
        </div>
      </details>
    </>
  );
}

function ImplementedSections({ data: { entry, install }, doc }: { data: ComponentData; doc: ComponentDoc }) {
  const [first, ...rest] = doc.examples;
  return (
    <>
      <Installation install={install} />
      {first && <ExampleSection id="usage" example={first} />}
      {rest.map((example) => (
        <ExampleSection key={example.title} example={example} />
      ))}
      <DocSection id="anatomy" title="Anatomy and states">
        <SpecText text={entry.sections["Anatomy"]} />
        <SpecText text={entry.sections["Variants and sizes"]} />
        <SpecText text={entry.sections["States"]} />
      </DocSection>
    </>
  );
}

function SpecOnlyNotice() {
  return (
    <DocSection id="status" title="Not implemented yet">
      <p className="text-body text-secondary">
        This page shows the spec from <code className={inlineCodeClass}>diako-ui/</code>. The live preview,
        examples, installation, keyboard and responsive notes appear when the component is built.
      </p>
    </DocSection>
  );
}

function ComponentDocView({ data }: { data: ComponentData }) {
  const { entry, props } = data;
  const doc = useDoc(entry.slug);
  const { sections } = entry;
  return (
    <DocPage
      header={
        <PageHeader
          overline={entry.group}
          title={entry.name}
          description={<InlineMarkdown text={entry.summary} />}
          end={
            entry.extension && (
              <span className="inline-flex h-(--badge-height) items-center rounded-badge bg-brand-subtle px-2.5 text-label-sm text-brand-ink">
                Diako extension
              </span>
            )
          }
        />
      }
    >
      <DocSection id="when-to-use" title="When to use">
        <SpecText text={sections["When to use"]} />
      </DocSection>

      {doc ? <ImplementedSections data={data} doc={doc} /> : <SpecOnlyNotice />}
      {!doc && (
        <DocSection id="anatomy" title="Anatomy and states">
          <SpecText text={sections["Anatomy"]} />
          <SpecText text={sections["Variants and sizes"]} />
          <SpecText text={sections["States"]} />
        </DocSection>
      )}

      <DocSection id="props" title="Props" description="Generated from diako-ui/index.d.ts.">
        <PropsTable props={props} />
      </DocSection>
      <DocSection id="tokens" title="Tokens">
        <SpecText text={sections["Tokens"]} />
      </DocSection>
      <DocSection id="direction" title="Direction (LTR / RTL)">
        <SpecText text={sections["Direction (LTR / RTL)"]} />
      </DocSection>
      {doc?.keyboard && (
        <DocSection id="keyboard" title="Keyboard">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-[max-content_1fr]">
            {doc.keyboard.map(({ keys, action }) => (
              <div key={keys} className="contents">
                <dt>
                  <kbd className={inlineCodeClass} dir="ltr">
                    {keys}
                  </kbd>
                </dt>
                <dd className="text-body text-secondary">{action}</dd>
              </div>
            ))}
          </dl>
        </DocSection>
      )}
      {doc?.responsive && (
        <DocSection id="responsive" title="Responsive">
          <List items={doc.responsive} />
        </DocSection>
      )}
      <DocSection id="accessibility" title="Accessibility">
        <SpecText text={sections["Accessibility"]} />
      </DocSection>
      <DocSection id="dont" title="Do and don't">
        <SpecText text={sections["Don't"]} />
      </DocSection>
      {entry.related.length > 0 && (
        <DocSection id="related" title="Related">
          <List
            items={entry.related.map((related) => (
              <>
                <Link
                  to={`/components/${related.slug}`}
                  {...warmLink(related.slug)}
                  className="font-medium text-link hover:underline"
                >
                  {related.name}
                </Link>
                {" — "}
                {related.rule}
              </>
            ))}
          />
        </DocSection>
      )}
    </DocPage>
  );
}

/** The handoff page of one component: spec text from diako-ui/, live parts from src/docs/components/<slug>/doc.ts. */
export function ComponentPage({ data }: { data: ComponentData }) {
  return <ComponentDocView key={data.entry.slug} data={data} />;
}
