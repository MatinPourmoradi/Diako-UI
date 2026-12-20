import { FormField, Input, Textarea } from "diakokit";

export default function RowLayout() {
  // Settings pages: label in a 1fr column beside the control; stacks again below sm.
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <FormField layout="row" label="Workspace name" hint="Shown in the sidebar and in emails.">
        <Input defaultValue="Diako Labs" />
      </FormField>
      <FormField layout="row" label="Description">
        <Textarea autoGrow maxCount={160} />
      </FormField>
      <FormField layout="row" label="Workspace ID" disabled>
        <Input dir="ltr" defaultValue="ws-0042" />
      </FormField>
    </div>
  );
}
