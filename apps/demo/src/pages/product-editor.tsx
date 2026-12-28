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
import { plain, useFormat } from "../lib/format.ts";
import { useWords, type Words } from "../lib/words.ts";

const SUPPLIERS: { value: string; label: Words; description: Words }[] = [
  {
    value: "atelier",
    label: ["Atelier Nord", "آتلیه نورد"],
    description: ["Lisbon · apparel", "لیسبون · پوشاک"],
  },
  {
    value: "stride",
    label: ["Stride Works", "کفش‌سازی استراید"],
    description: ["Porto · footwear", "پورتو · کفش"],
  },
  { value: "kiln", label: ["Kiln & Co", "سرامیک کوره"], description: ["Isfahan · home", "اصفهان · خانه"] },
];

const COLOURS: { token: string; label: Words; light?: boolean }[] = [
  { token: "neutral", label: ["Natural", "طبیعی"] },
  { token: "brand", label: ["Violet", "بنفش"] },
  { token: "info", label: ["Sky", "آسمانی"] },
  { token: "success", label: ["Moss", "خزه‌ای"] },
  { token: "warning", label: ["Amber", "کهربایی"], light: true },
];

/** Add or edit a product. Every field validates on submit; the first error is summarised at the top. */
export function ProductEditor() {
  const { t, term } = useWords();
  const { id } = useParams();
  const existing = products.find((p) => p.id === id);
  const navigate = useNavigate();
  const toast = useToast();
  const format = useFormat();

  const [name, setName] = useState(existing ? term(existing.name) : "");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(existing ? format.digits(String(existing.price)) : "");
  const [stock, setStock] = useState<number | null>(existing?.stock ?? 0);
  const [category, setCategory] = useState<string>(existing?.category ?? t("Apparel", "پوشاک"));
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
    if (!name.trim()) next.name = t("Give the product a name.", "برای محصول یک نام بنویسید.");
    if (!(Number(plain(price)) > 0))
      next.price = t(
        "Enter a price above 0, like 48 or 48.50.",
        "قیمتی بیشتر از ۰ بنویسید، مثل ۴۸ یا ۴۸٫۵۰.",
      );
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setSaving(false);
    setDirty(false);
    toast.show({
      title: existing
        ? t("Product saved", "محصول ذخیره شد")
        : t(`${name} added to the shop`, `${name} به فروشگاه اضافه شد`),
      status: "success",
    });
    navigate("/products");
  };

  const errorList = Object.values(errors);

  return (
    <LoadingOverlay loading={saving} label={t("Saving the product", "در حال ذخیرهٔ محصول")}>
      <div className="grid gap-(--gap-bento)">
        <PageHeader
          title={existing ? term(existing.name) : t("Add a product", "افزودن محصول")}
          breadcrumb={
            <Breadcrumb
              items={[
                { label: t("Products", "محصولات"), href: "/products" },
                { label: existing ? term(existing.name) : t("New product", "محصول تازه") },
              ]}
              renderLink={(item) => <Link to={item.href ?? "/"} />}
            />
          }
        />

        {errorList.length > 0 && (
          <Alert
            tone="danger"
            title={t(
              `Fix ${errorList.length === 1 ? "one thing" : `${errorList.length} things`} before saving`,
              `پیش از ذخیره ${format.count(errorList.length)} مورد را درست کنید`,
            )}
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
          <FormSection
            title={t("Basics", "اطلاعات اصلی")}
            description={t("What shoppers see first.", "چیزی که خریداران اول می‌بینند.")}
          >
            <FormField label={t("Name", "نام")} required error={errors.name}>
              <Input
                value={name}
                invalid={Boolean(errors.name)}
                onChange={(e) => touch(setName)(e.target.value)}
              />
            </FormField>
            <FormField
              label={t("Description", "توضیح")}
              hint={t("Two or three sentences work best.", "دو یا سه جمله کافی است.")}
            >
              <Textarea
                autoGrow
                maxCount={300}
                value={description}
                onChange={(e) => touch(setDescription)(e.target.value)}
              />
            </FormField>
            <ChoiceCardGroup legend={t("Product type", "نوع محصول")} layout="grid" columns={2}>
              <ChoiceCard
                name="kind"
                value="physical"
                title={t("Physical", "فیزیکی")}
                description={t("Shipped in a parcel", "با بسته ارسال می‌شود")}
                checked={kind === "physical"}
                onChange={() => touch(setKind)("physical")}
              />
              <ChoiceCard
                name="kind"
                value="digital"
                title={t("Digital", "دیجیتال")}
                description={t("A download or a code", "فایل دانلودی یا کد")}
                checked={kind === "digital"}
                onChange={() => touch(setKind)("digital")}
              />
            </ChoiceCardGroup>
          </FormSection>

          <FormSection title={t("Price and stock", "قیمت و موجودی")}>
            <FormField label={t("Price", "قیمت")} required error={errors.price}>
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
              label={t("Launch discount", "تخفیف شروع فروش")}
              hint={
                discount
                  ? t("Sells for", "قیمت فروش:") +
                    ` ${format.money(Number(plain(price) || 0) * (1 - discount / 100), 2)}`
                  : t("No discount", "بدون تخفیف")
              }
            >
              <Slider
                aria-label={t("Launch discount", "تخفیف شروع فروش")}
                value={discount}
                onValueChange={(v) => touch(setDiscount)(v as number)}
                min={0}
                max={50}
                step={5}
                formatValue={format.percent}
                showScale
              />
            </FormField>
            <Checkbox
              label={t("Track stock", "پیگیری موجودی")}
              description={t("Hide the product when it sells out.", "وقتی تمام شد، محصول پنهان شود.")}
              checked={trackStock}
              onCheckedChange={touch(setTrackStock)}
            />
            {trackStock && (
              <FormField label={t("In stock", "موجود")}>
                <NumberInput value={stock} onValueChange={touch(setStock)} min={0} unit={t("pcs", "عدد")} />
              </FormField>
            )}
          </FormSection>

          <FormSection
            title={t("Organise", "دسته‌بندی")}
            description={t(
              "Helps shoppers and your team find it.",
              "تا خریداران و تیم شما راحت پیدایش کنند.",
            )}
          >
            <FormField label={t("Category", "دسته")}>
              <Select
                options={CATEGORIES.map((c) => ({ value: c, label: term(c) }))}
                value={category}
                onValueChange={touch(setCategory)}
              />
            </FormField>
            <FormField
              label={t("Supplier", "تأمین‌کننده")}
              hint={t("Type to search, or add a new one.", "برای جستجو بنویسید، یا یکی تازه اضافه کنید.")}
            >
              <Combobox
                options={SUPPLIERS.map((s) => ({
                  ...s,
                  label: t(...s.label),
                  description: t(...s.description),
                }))}
                value={supplier}
                onValueChange={touch(setSupplier)}
                placeholder={t("Choose a supplier", "انتخاب تأمین‌کننده")}
                creatable
                onCreate={(q) =>
                  toast.show({ title: t(`Supplier “${q}” added`, `تأمین‌کنندهٔ «${q}» اضافه شد`) })
                }
              />
            </FormField>
            <FormField label={t("Tags", "برچسب‌ها")}>
              <TagInput
                value={tags}
                onValueChange={touch(setTags)}
                options={["bestseller", "new", "eco", "gift", "limited"].map((tag) => ({
                  value: tag,
                  label: term(tag),
                }))}
                placeholder={t("Add a tag", "افزودن برچسب")}
                max={5}
              />
            </FormField>
            <FormField label={t("Colour", "رنگ")}>
              <SwatchPicker
                aria-label={t("Colour", "رنگ")}
                options={COLOURS.map((c) => ({ ...c, label: t(...c.label) }))}
                value={colour}
                onValueChange={touch(setColour)}
              />
            </FormField>
          </FormSection>

          <FormSection
            title={t("Photos", "عکس‌ها")}
            description={t("JPG or PNG, up to 5 MB each.", "JPG یا PNG، هر کدام تا ۵ مگابایت.")}
          >
            <FileUpload
              accept="image/*"
              multiple
              maxSizeMb={5}
              onFiles={(added) => touch(setFiles)([...files, ...added])}
              onReject={(r) =>
                toast.show({
                  title: t(
                    `${r.length} file(s) skipped: too big or not an image`,
                    `${format.count(r.length)} فایل اضافه نشد: حجمش زیاد است یا تصویر نیست`,
                  ),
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

          <FormSection title={t("Availability", "زمان عرضه")}>
            <Switch
              layout="row"
              label={t("Show in the shop", "نمایش در فروشگاه")}
              description={t("Off keeps it as a draft.", "اگر خاموش باشد، پیش‌نویس می‌ماند.")}
              checked={published}
              onCheckedChange={touch(setPublished)}
            />
            <FormField
              label={t("Launch date", "تاریخ شروع فروش")}
              hint={t("Leave empty to launch now.", "برای شروع از همین حالا، خالی بگذارید.")}
            >
              <DatePicker
                value={launch}
                onValueChange={touch(setLaunch)}
                placeholder={t("Pick a date", "انتخاب تاریخ")}
              />
            </FormField>
            <RadioGroup legend={t("Shipping", "ارسال")} value={shipping} onValueChange={touch(setShipping)}>
              <Radio
                value="standard"
                label={t("Standard", "عادی")}
                description={t(
                  "3–5 days, free over $80",
                  `۳ تا ۵ روز، رایگان برای خرید بالای ${format.money(80)}`,
                )}
              />
              <Radio
                value="express"
                label={t("Express", "فوری")}
                description={t("Next day, $12", `روز بعد، ${format.money(12)}`)}
              />
              <Radio
                value="pickup"
                label={t("Pickup only", "فقط تحویل حضوری")}
                disabled={kind === "digital"}
              />
            </RadioGroup>
          </FormSection>

          <FormActions sticky={dirty}>
            <Button variant="ghost" render={<Link to="/products" />}>
              {t("Cancel", "انصراف")}
            </Button>
            <Button type="submit" loading={saving}>
              {existing ? t("Save", "ذخیره") : t("Add product", "افزودن محصول")}
            </Button>
          </FormActions>
        </form>
      </div>
    </LoadingOverlay>
  );
}
