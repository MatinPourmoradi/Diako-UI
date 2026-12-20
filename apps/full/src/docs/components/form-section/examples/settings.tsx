import { Button, FormActions, FormField, FormSection, Input, Select, Switch } from "diakokit";
import { useState } from "react";

const initial = { name: "Acme Inc.", url: "acme", language: "en", digest: true };

export default function Settings() {
  const [form, setForm] = useState(initial);
  const dirty = JSON.stringify(form) !== JSON.stringify(initial);
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((all) => ({ ...all, [key]: value }));

  return (
    <form className="w-full" onSubmit={(event) => event.preventDefault()}>
      <FormSection title="Workspace" description="How your team and customers see this workspace.">
        <FormField label="Name">
          <Input value={form.name} onChange={(event) => set("name", event.target.value)} />
        </FormField>
        <FormField label="URL" hint="Changing it breaks old links.">
          <Input
            value={form.url}
            onChange={(event) => set("url", event.target.value)}
            dir="ltr"
            affix=".diako.app"
          />
        </FormField>
      </FormSection>
      <FormSection title="Preferences" description="Defaults for new members.">
        <FormField label="Language">
          <Select
            options={[
              { value: "en", label: "English" },
              { value: "fa", label: "فارسی" },
            ]}
            value={form.language}
            onValueChange={(value) => set("language", value)}
          />
        </FormField>
        <Switch
          label="Weekly digest email"
          checked={form.digest}
          onCheckedChange={(on) => set("digest", on)}
        />
      </FormSection>
      {/* Edit any field: the actions row sticks to the bottom with "Unsaved changes". */}
      <FormActions sticky={dirty}>
        <Button variant="ghost" disabled={!dirty} onClick={() => setForm(initial)}>
          Discard
        </Button>
        <Button type="submit" disabled={!dirty}>
          Save changes
        </Button>
      </FormActions>
    </form>
  );
}
