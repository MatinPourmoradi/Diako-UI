import { Accordion, AccordionItem, Avatar } from "diakokit";
import { CreditCard, Shield } from "lucide-react";

export default function SubtitleIcon() {
  return (
    <Accordion className="w-full max-w-lg">
      <AccordionItem
        value="profile"
        title="Sara Ahmadi"
        subtitle="Owner · 3 workspaces"
        icon={<Avatar name="Sara Ahmadi" size="sm" />}
      >
        Joined in March 2024. Manages billing and members.
      </AccordionItem>
      <AccordionItem value="security" title="Security" subtitle="2-step verification is on" icon={<Shield />}>
        Sign-in needs a code from your phone. Recovery codes were last generated 40 days ago.
      </AccordionItem>
      <AccordionItem value="billing" title="Billing" subtitle="Next invoice on 1 April" icon={<CreditCard />}>
        Pro plan, paid yearly. Card ending in 4242.
      </AccordionItem>
    </Accordion>
  );
}
