import {
  Alert,
  Breadcrumb,
  Button,
  Checkbox,
  ChoiceCard,
  ChoiceCardGroup,
  Combobox,
  DatePicker,
  FileItem,
  FileUpload,
  FormActions,
  FormField,
  FormSection,
  Input,
  InputGroup,
  InputGroupAddon,
  LoadingOverlay,
  NumberInput,
  PageHeader,
  Radio,
  RadioGroup,
  Select,
  Slider,
  SwatchPicker,
  Switch,
  TagInput,
  Textarea,
  useToast,
} from "diakokit";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { CATEGORIES, products } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";

const SUPPLIERS = [
  { value: "atelier", label: "Atelier Nord", description: "Lisbon · apparel" },
  { value: "stride", label: "Stride Works", description: "Porto · footwear" },
  { value: "kiln", label: "Kiln & Co", description: "Isfahan · home" },
];

const COLOURS = [
  { token: "neutral", label: "Natural" },
  { token: "brand", label: "Violet" },
  { token: "info", label: "Sky" },
  { token: "success", label: "Moss" },
  { token: "warning", label: "Amber", light: true },
];

/** Add or edit a product. Every field validates on submit; the first error is summarised at the top. */
export function ProductEditor() {
  const { id } = useParams();
  const existing = products.find((p) => p.id === id);
  const navigate = useNavigate();
  const toast = useToast();
  const format = useFormat();

  const [name, setName] = useState(existing?.name ?? "");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(existing ? String(existing.price) : "");
  const [stock, setStock] = useState<number | null>(existing?.stock ?? 0);
  const [category, setCategory] = useState<string>(existing?.category ?? "Apparel");
  const [supplier, setSupplier] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>(existing?.tags ?? []);
  const [kind, setKind] = useState("physical");
  const [shipping, setShipping] = useState("standard");
  const [colour, setColour] = useState("neutral");
  const [discount, setDiscount] = useState(0);
  const [launch, setLaunch] = useState("");
  const [published, setPublished] = useState(existing?.published ?? true);
  const [trackStock, setTrackStock] = useState(true);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  const touch =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setDirty(true);
    };

  const save = async () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Give the product a name.";
    if (!(Number(price) > 0)) next.price = "Enter a price above 0, like 48 or 48.50.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setSaving(false);
    setDirty(false);
    toast.show({ title: existing ? "Product saved" : `${name} added to the shop`, status: "success" });
    navigate("/products");
  };

  const errorList = Object.values(errors);

  return (
    <LoadingOverlay loading={saving} label="Saving the product">
      <div className="grid gap-(--gap-bento)">
        <PageHeader
          title={existing ? existing.name : "Add a product"}
          breadcrumb={
            <Breadcrumb
              items={[
                { label: "Products", href: "/products" },
                { label: existing ? existing.name : "New product" },
              ]}
              renderLink={(item) => <Link to={item.href ?? "/"} />}
            />
          }
        />

        {errorList.length > 0 && (
          <Alert
            tone="danger"
            title={`Fix ${errorList.length === 1 ? "one thing" : `${errorList.length} things`} before saving`}
          >
            <ul className="list-disc ps-5">
              {errorList.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </Alert>
        )}

        <form
          className="grid gap-(--gap-bento) nests nests-tile rounded-tile bg-surface p-(--pad-tile) sm:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          <FormSection title="Basics" description="What shoppers see first.">
            <FormField label="Name" required error={errors.name}>
              <Input
                value={name}
                invalid={Boolean(errors.name)}
                onChange={(e) => touch(setName)(e.target.value)}
              />
            </FormField>
            <FormField label="Description" hint="Two or three sentences work best.">
              <Textarea
                autoGrow
                maxCount={300}
                value={description}
                onChange={(e) => touch(setDescription)(e.target.value)}
              />
            </FormField>
            <ChoiceCardGroup legend="Product type" layout="grid" columns={2}>
              <ChoiceCard
                name="kind"
                value="physical"
                title="Physical"
                description="Shipped in a parcel"
                checked={kind === "physical"}
                onChange={() => touch(setKind)("physical")}
              />
              <ChoiceCard
                name="kind"
                value="digital"
                title="Digital"
                description="A download or a code"
                checked={kind === "digital"}
                onChange={() => touch(setKind)("digital")}
              />
            </ChoiceCardGroup>
          </FormSection>

          <FormSection title="Price and stock">
            <FormField label="Price" required error={errors.price}>
              <InputGroup>
                <InputGroupAddon>$</InputGroupAddon>
                <Input
                  inputMode="decimal"
                  dir="ltr"
                  value={price}
                  invalid={Boolean(errors.price)}
                  onChange={(e) => touch(setPrice)(e.target.value)}
                />
              </InputGroup>
            </FormField>
            <FormField
              label="Launch discount"
              hint={
                discount
                  ? `Sells for ${format.money(Number(price || 0) * (1 - discount / 100), 2)}`
                  : "No discount"
              }
            >
              <Slider
                aria-label="Launch discount"
                value={discount}
                onValueChange={(v) => touch(setDiscount)(v as number)}
                min={0}
                max={50}
                step={5}
                formatValue={(v) => `${v}%`}
                showScale
              />
            </FormField>
            <Checkbox
              label="Track stock"
              description="Hide the product when it sells out."
              checked={trackStock}
              onCheckedChange={touch(setTrackStock)}
            />
            {trackStock && (
              <FormField label="In stock">
                <NumberInput value={stock} onValueChange={touch(setStock)} min={0} unit="pcs" />
              </FormField>
            )}
          </FormSection>

          <FormSection title="Organise" description="Helps shoppers and your team find it.">
            <FormField label="Category">
              <Select
                options={CATEGORIES.map((c) => ({ value: c, label: c }))}
                value={category}
                onValueChange={touch(setCategory)}
              />
            </FormField>
            <FormField label="Supplier" hint="Type to search, or add a new one.">
              <Combobox
                options={SUPPLIERS}
                value={supplier}
                onValueChange={touch(setSupplier)}
                placeholder="Choose a supplier"
                creatable
                onCreate={(q) => toast.show({ title: `Supplier “${q}” added` })}
              />
            </FormField>
            <FormField label="Tags">
              <TagInput
                value={tags}
                onValueChange={touch(setTags)}
                options={["bestseller", "new", "eco", "gift", "limited"].map((t) => ({ value: t, label: t }))}
                placeholder="Add a tag"
                max={5}
              />
            </FormField>
            <FormField label="Colour">
              <SwatchPicker
                aria-label="Colour"
                options={COLOURS}
                value={colour}
                onValueChange={touch(setColour)}
              />
            </FormField>
          </FormSection>

          <FormSection title="Photos" description="JPG or PNG, up to 5 MB each.">
            <FileUpload
              accept="image/*"
              multiple
              maxSizeMb={5}
              onFiles={(added) => touch(setFiles)([...files, ...added])}
              onReject={(r) =>
                toast.show({
                  title: `${r.length} file(s) skipped: too big or not an image`,
                  status: "danger",
                })
              }
            />
            {files.map((file) => (
              <FileItem
                key={file.name + file.size}
                name={file.name}
                size={file.size}
                file={file}
                state="done"
                onRemove={() => setFiles((list) => list.filter((f) => f !== file))}
              />
            ))}
          </FormSection>

          <FormSection title="Availability">
            <Switch
              layout="row"
              label="Show in the shop"
              description="Off keeps it as a draft."
              checked={published}
              onCheckedChange={touch(setPublished)}
            />
            <FormField label="Launch date" hint="Leave empty to launch now.">
              <DatePicker value={launch} onValueChange={touch(setLaunch)} placeholder="Pick a date" />
            </FormField>
            <RadioGroup legend="Shipping" value={shipping} onValueChange={touch(setShipping)}>
              <Radio value="standard" label="Standard" description="3–5 days, free over $80" />
              <Radio value="express" label="Express" description="Next day, $12" />
              <Radio value="pickup" label="Pickup only" disabled={kind === "digital"} />
            </RadioGroup>
          </FormSection>

          <FormActions sticky={dirty}>
            <Button variant="ghost" render={<Link to="/products" />}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {existing ? "Save" : "Add product"}
            </Button>
          </FormActions>
        </form>
      </div>
    </LoadingOverlay>
  );
}
