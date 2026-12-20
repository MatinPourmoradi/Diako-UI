import { Accordion, AccordionItem, Switch } from "diakokit";

export default function Cards() {
  return (
    <Accordion variant="card" type="multiple" className="w-full max-w-xl">
      <AccordionItem value="notifications" title="Notifications">
        <div className="grid gap-3">
          <Switch label="Email me when a request is approved" defaultChecked />
          <Switch label="Weekly summary" />
        </div>
      </AccordionItem>
      <AccordionItem value="advanced" title="Advanced">
        Webhooks, API tokens and audit log retention live here. Changes apply to the whole workspace.
      </AccordionItem>
      <AccordionItem value="sso" title="Single sign-on (Scale plan)" disabled>
        Available on the Scale plan.
      </AccordionItem>
    </Accordion>
  );
}
