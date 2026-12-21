import { Accordion, AccordionItem } from "diakokit";

export default function Disabled() {
  return (
    <Accordion variant="card" className="w-full max-w-lg">
      <AccordionItem value="basic" title="Basic plan">
        Up to 3 members.
      </AccordionItem>
      <AccordionItem value="team" title="Team plan" subtitle="Not available in your region" disabled>
        Up to 20 members.
      </AccordionItem>
    </Accordion>
  );
}
