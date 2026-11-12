import { DocPage } from "../components/doc-page.tsx";
import { use, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { CodeBlock } from "../components/code-block.tsx";
import { DocSection } from "../components/doc-section.tsx";
import { InlineMarkdown, inlineCodeClass } from "../components/inline-markdown.tsx";
import { PageHeader } from "../components/page-header.tsx";
import { Preview } from "../components/preview.tsx";
import { PropsTable } from "../components/props-table.tsx";
import { findEntry, loadDoc } from "../docs/catalog.ts";
import type { CatalogEntry, ComponentDoc, DocExample } from "../docs/types.ts";
import { NotFoundPage } from "./not-found-page.tsx";

/** One promise per slug, so `use()` gets a stable promise across renders. */
const docRequests = new Map<string, Promise<ComponentDoc | undefined>>();
function requestDoc(slug: string) {
  let request = docRequests.get(slug);
  if (!request) {
    request = loadDoc(slug);
    docRequests.set(slug, request);
  }
  return request;
}

function SpecText({ text }: { text: string | undefined }) {
  return text ? (
    <p className="text-body text-secondary">
      <InlineMarkdown text={text} />
    </p>
  ) : null;
}

function Example({ example }: { example: DocExample }) {
  const { Component } = example;
  return (
    <div className="flex flex-col gap-3">
      <div>
        <h3 className="text-h4 text-primary">{example.title}</h3>
        {example.description && <p className="text-body-sm text-muted">{example.description}</p>}
      </div>
      <Preview>
        <Component />
      </Preview>
      <CodeBlock code={example.code} />
    </div>
  );
}

function StatusBadge({ implemented }: { implemented: boolean }) {
  return (
    <span
      className={
        "inline-flex h-(--badge-height) items-center rounded-badge px-2.5 text-label-sm " +
        (implemented ? "bg-accent text-on-accent" : "bg-badge-neutral text-on-badge-neutral")
      }
    >
      {implemented ? "Implemented" : "Spec only"}
    </span>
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

function ImplementedSections({ entry, doc }: { entry: CatalogEntry; doc: ComponentDoc }) {
  const [first, ...rest] = doc.examples;
  const install = ["npm i", ...(doc.install.dependencies ?? [])].join(" ");
  return (
    <>
      {first && (
        <DocSection id="preview" title="Preview">
          <Example example={first} />
        </DocSection>
      )}
      <DocSection
        id="installation"
        title="Installation"
        description="Copy these files from packages/ui into your project."
      >
        <List
          items={doc.install.files.map((file) => (
            <code className={inlineCodeClass} dir="ltr">
              {file}
            </code>
          ))}
        />
        {doc.install.dependencies?.length ? (
          <CodeBlock code={install} language="bash" label="Dependencies" />
        ) : null}
      </DocSection>
      <DocSection id="anatomy" title="Anatomy">
        <SpecText text={entry.sections["Anatomy"]} />
      </DocSection>
      <DocSection id="variants" title="Variants and states">
        <SpecText text={entry.sections["Variants and sizes"]} />
        <SpecText text={entry.sections["States"]} />
        {rest.map((example) => (
          <Example key={example.title} example={example} />
        ))}
      </DocSection>
    </>
  );
}

function SpecOnlyNotice() {
  return (
    <DocSection id="status" title="Not implemented yet">
      <p className="text-body text-secondary">
        This page shows the spec from <code className={inlineCodeClass}>halo-ui/</code>. The live preview,
        examples, installation, keyboard and responsive notes appear when the component is built.
      </p>
    </DocSection>
  );
}

function ComponentDocView({ entry }: { entry: CatalogEntry }) {
  const doc = use(requestDoc(entry.slug));
  const { sections } = entry;
  return (
    <DocPage
      header={
        <PageHeader
          overline={entry.group}
          title={entry.name}
          description={<InlineMarkdown text={entry.summary} />}
          end={
            <div className="flex flex-wrap gap-2">
              {entry.extension && (
                <span className="inline-flex h-(--badge-height) items-center rounded-badge bg-brand-subtle px-2.5 text-label-sm text-brand-ink">
                  Halo extension
                </span>
              )}
              <StatusBadge implemented={Boolean(doc)} />
            </div>
          }
        />
      }
    >
      <DocSection id="when-to-use" title="When to use">
        <SpecText text={sections["When to use"]} />
      </DocSection>

      {doc ? <ImplementedSections entry={entry} doc={doc} /> : <SpecOnlyNotice />}
      {!doc && (
        <DocSection id="anatomy" title="Anatomy and states">
          <SpecText text={sections["Anatomy"]} />
          <SpecText text={sections["Variants and sizes"]} />
          <SpecText text={sections["States"]} />
        </DocSection>
      )}

      <DocSection id="props" title="Props" description="Generated from halo-ui/index.d.ts.">
        <PropsTable names={entry.api} />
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
                <Link to={`/components/${related.slug}`} className="font-medium text-link hover:underline">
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

/** The handoff page of one component: spec text from halo-ui/, live parts from src/docs/components/<slug>/doc.ts. */
export function ComponentPage() {
  const { slug = "" } = useParams();
  const entry = findEntry(slug);
  return entry ? <ComponentDocView key={slug} entry={entry} /> : <NotFoundPage />;
}
