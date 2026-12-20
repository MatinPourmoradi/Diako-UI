import { Button, FormField, Input, InputGroup, InputGroupAddon, NumberInput, Select } from "diakokit";
import { useState } from "react";

const currencies = [
  { value: "usd", label: "USD" },
  { value: "eur", label: "EUR" },
  { value: "irr", label: "IRR" },
];

export default function Parts() {
  const [amount, setAmount] = useState<number | null>(120);
  const [currency, setCurrency] = useState("usd");
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {/* A URL group stays left-to-right so the domain comes first, even in a Persian form. */}
      <FormField label="Workspace URL">
        <div dir="ltr">
          <InputGroup>
            <InputGroupAddon>https://</InputGroupAddon>
            <Input placeholder="acme" />
            <InputGroupAddon>.diako.app</InputGroupAddon>
          </InputGroup>
        </div>
      </FormField>
      <FormField label="Budget">
        <InputGroup>
          <NumberInput value={amount} onValueChange={setAmount} min={0} />
          <Select
            aria-label="Currency"
            options={currencies}
            value={currency}
            onValueChange={setCurrency}
            className="w-28"
          />
        </InputGroup>
      </FormField>
      <InputGroup>
        <Input aria-label="Invite by email" type="email" placeholder="name@company.com" dir="ltr" />
        <Button>Invite</Button>
      </InputGroup>
    </div>
  );
}
