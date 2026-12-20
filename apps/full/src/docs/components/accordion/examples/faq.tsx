import { Accordion } from "diakokit";

export default function Faq() {
  return (
    <Accordion
      className="w-full max-w-xl"
      defaultOpen={["billing"]}
      items={[
        {
          id: "billing",
          title: "When am I billed?",
          content:
            "On the first day of each month, for the seats active on that day. Seats added mid-month are prorated.",
        },
        {
          id: "cancel",
          title: "Can I cancel at any time?",
          content:
            "Yes. Your workspace stays active until the end of the billing period, then becomes read-only.",
        },
        {
          id: "data",
          title: "Where is my data stored?",
          content:
            "In the EU region you chose at sign-up. You can export everything as CSV or JSON from Settings.",
        },
      ]}
    />
  );
}
