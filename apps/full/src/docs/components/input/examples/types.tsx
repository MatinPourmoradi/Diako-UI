import { FormField, Input } from "diakokit";
import { Globe, Phone } from "lucide-react";

export default function Types() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Website">
        <Input type="url" dir="ltr" leadingIcon={<Globe />} placeholder="https://" />
      </FormField>
      <FormField label="Phone">
        <Input type="tel" dir="ltr" leadingIcon={<Phone />} placeholder="+98 912 000 0000" />
      </FormField>
      <FormField label="Storage">
        <Input type="number" dir="ltr" affix="GB" defaultValue={50} />
      </FormField>
      <FormField label="Search">
        <Input type="search" variant="soft" kbd={["Mod", "K"]} placeholder="Search…" />
      </FormField>
    </div>
  );
}
