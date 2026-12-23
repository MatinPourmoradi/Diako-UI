import {
  Button,
  Checkbox,
  ChoiceCard,
  ChoiceCardGroup,
  Combobox,
  DatePicker,
  FormField,
  FormSection,
  InlineEdit,
  Input,
  InputGroup,
  InputGroupAddon,
  NumberInput,
  Radio,
  RadioGroup,
  Select,
  SwatchPicker,
  Textarea,
} from "diakokit";
import { Search } from "lucide-react";
import { useState } from "react";
import { Frame } from "../../home/demos/frame.tsx";
import { MONTH } from "../../home/demos/shared.ts";

export function Find() {
  const [value, setValue] = useState("");
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Input
        aria-label="Search"
        placeholder="Search orders"
        leadingIcon={<Search />}
        clearable
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onClear={() => setValue("")}
      />
    </div>
  );
}

const PLANS = [
  { value: "free", label: "Free" },
  { value: "team", label: "Team" },
  { value: "business", label: "Business" },
];

export function Choose() {
  const [plan, setPlan] = useState<string | null>(null);
  return (
    <Frame title="Plan">
      <div className="flex-1">
        <Select
          aria-label="Plan"
          placeholder="Choose a plan"
          options={PLANS}
          value={plan}
          onValueChange={setPlan}
        />
      </div>
    </Frame>
  );
}

const TASKS = ["Pack the lamp", "Call the courier"];

export function Tasks() {
  return (
    <Frame title="Before it ships">
      {TASKS.map((task) => (
        <Checkbox key={task} lineThrough label={task} />
      ))}
    </Frame>
  );
}

export function Shipping() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <RadioGroup legend="Delivery" defaultValue="standard">
        <Radio value="standard" label="Standard" description="Three to five days" />
        <Radio value="express" label="Express" description="Tomorrow by noon" />
        <Radio value="pickup" label="Pick it up" description="Ready in an hour" />
      </RadioGroup>
    </div>
  );
}

export function Email() {
  const [value, setValue] = useState("");
  const wrong = value.length > 3 && !/^\S+@\S+\.\S+$/.test(value);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <FormField
        label="Work email"
        hint="We send the receipt here."
        error={wrong ? "That address is not complete yet." : undefined}
      >
        <Input
          placeholder="you@company.com"
          value={value}
          autoComplete="off"
          onChange={(event) => setValue(event.target.value)}
        />
      </FormField>
    </div>
  );
}

export function Note() {
  const [value, setValue] = useState("");
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Textarea
        aria-label="Note"
        placeholder="Leave a note"
        rows={3}
        maxCount={60}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}

export function Amount() {
  const [value, setValue] = useState<number | null>(2);
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <span className="text-label-lg">Seats</span>
      <NumberInput
        aria-label="Seats"
        min={1}
        max={50}
        value={value}
        onValueChange={setValue}
        className="max-w-40"
      />
    </div>
  );
}

export function When() {
  const [date, setDate] = useState(`${MONTH}-12`);
  return (
    <Frame title="Delivery day">
      <div className="flex-1">
        <DatePicker aria-label="Delivery day" value={date} onValueChange={setDate} />
      </div>
    </Frame>
  );
}

const CITIES = ["Amsterdam", "Berlin", "Bergen", "Lisbon", "Madrid", "Toronto"].map((label) => ({
  value: label.toLowerCase(),
  label,
}));

export function City() {
  const [city, setCity] = useState<string | null>(null);
  return (
    <Frame title="Ship to">
      <div className="flex-1">
        <Combobox
          aria-label="City"
          placeholder="Type a city"
          options={CITIES}
          value={city}
          onValueChange={setCity}
        />
      </div>
    </Frame>
  );
}

export function Plans() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <ChoiceCardGroup legend="Workspace size">
        <ChoiceCard
          name="gallery-size"
          value="solo"
          title="Just me"
          description="One seat"
          end="$0"
          defaultChecked
        />
        <ChoiceCard name="gallery-size" value="team" title="A team" description="Up to ten" end="$24" />
        <ChoiceCard name="gallery-size" value="company" title="A company" description="No limit" end="$96" />
      </ChoiceCardGroup>
    </div>
  );
}

export function Address() {
  const [value, setValue] = useState("");
  return (
    <div className="flex flex-1 flex-col justify-center" dir="ltr">
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <Input
          aria-label="Workspace address"
          placeholder="acme"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <InputGroupAddon>.diako.app</InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export function Company() {
  const [name, setName] = useState("");
  return (
    <div className="flex flex-1 flex-col justify-center">
      <FormSection title="Company" description="Shown on every invoice.">
        <FormField label="Name">
          <Input placeholder="Northwind" value={name} onChange={(event) => setName(event.target.value)} />
        </FormField>
        <FormField label="Country">
          <Input placeholder="Germany" />
        </FormField>
        <Button className="justify-self-start" disabled={!name}>
          Save
        </Button>
      </FormSection>
    </div>
  );
}

export function Rename() {
  const [name, setName] = useState("Reception screen");
  return (
    <div className="flex flex-1 flex-col justify-center gap-1">
      <span className="text-body-sm text-muted">Device name</span>
      <InlineEdit aria-label="Device name" value={name} onSave={setName} />
    </div>
  );
}

const SWATCHES = [
  { token: "chart-1", label: "Violet" },
  { token: "chart-3", label: "Blue" },
  { token: "chart-4", label: "Amber" },
  { token: "chart-5", label: "Green" },
  { token: "accent", label: "Lime", light: true },
  { token: "danger", label: "Red" },
];

export function Swatches() {
  const [token, setToken] = useState("chart-1");
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <span
        aria-hidden
        className="size-16 rounded-card transition-colors duration-(--duration-slow)"
        style={{ background: `var(--${token})` }}
      />
      <SwatchPicker aria-label="Colour" options={SWATCHES} value={token} onValueChange={setToken} />
    </div>
  );
}
