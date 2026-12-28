import {
  Badge,
  BottomSheet,
  BottomSheetItem,
  Button,
  Card,
  EmptyState,
  Grid,
  HoverCard,
  HoverCardStats,
  IconButton,
  InlineEdit,
  PageHeader,
  Popover,
  PopoverActions,
  PopoverClose,
  PopoverText,
  Rating,
  Select,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  TreeView,
  useLocale,
  type TreeNode,
} from "diakokit";
import { ArrowDownUp, Info, LayoutGrid, List as ListIcon, PackageSearch, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router";
import { CATEGORIES, products as allProducts, type Product } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";
import { ProductEditor } from "./product-editor.tsx";
import { useWords, type Words } from "../lib/words.ts";

export function ProductsPage() {
  return (
    <Routes>
      <Route index element={<ProductList />} />
      <Route path="new" element={<ProductEditor />} />
      <Route path=":id" element={<ProductEditor />} />
    </Routes>
  );
}

type Sort = "name" | "price" | "stock" | "rating";
const SORTS: { value: Sort; label: Words }[] = [
  { value: "name", label: ["Name", "نام"] },
  { value: "price", label: ["Price", "قیمت"] },
  { value: "stock", label: ["Stock", "موجودی"] },
  { value: "rating", label: ["Rating", "امتیاز"] },
];

/** A soft coloured block stands in for a product photo. */
const HUE: Record<string, string> = {
  Apparel: "bg-brand-subtle",
  Footwear: "bg-info-subtle",
  Accessories: "bg-warning-subtle",
  Home: "bg-success-subtle",
  Beauty: "bg-danger-subtle",
};

function ProductList() {
  const { t, term } = useWords();
  const format = useFormat();
  const locale = useLocale();
  const [products, setProducts] = useState(allProducts);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<Sort>("name");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [sheet, setSheet] = useState(false);

  // Pretend the catalogue comes from a server, so the skeletons show for a moment.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const tree: TreeNode[] = [
    {
      id: "all",
      label: t("All products", "همهٔ محصولات"),
      meta: format.count(allProducts.length),
      children: CATEGORIES.map((c) => ({
        id: c,
        label: term(c),
        meta: format.count(allProducts.filter((p) => p.category === c).length),
      })),
    },
  ];

  const update = (id: string, patch: Partial<Product>) =>
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  const rows = products
    .filter((p) => category === "all" || p.category === category)
    .toSorted((a, b) =>
      sort === "name" ? term(a.name).localeCompare(term(b.name), locale) : b[sort] - a[sort],
    );

  const stockBadge = (p: Product) =>
    p.stock === 0 ? (
      <Badge tone="danger" variant="soft">
        {t("Sold out", "تمام شده")}
      </Badge>
    ) : p.stock < 8 ? (
      <Badge tone="warning" variant="soft">
        {t(`${format.count(p.stock)} left`, `${format.count(p.stock)} عدد مانده`)}
      </Badge>
    ) : (
      <Badge tone="success" variant="soft">
        {t("In stock", "موجود")}
      </Badge>
    );

  const nameWithCard = (p: Product) => (
    <HoverCard
      trigger={
        <Link to={`/products/${p.id}`} className="font-medium text-primary hover:underline">
          {term(p.name)}
        </Link>
      }
    >
      <div className="grid gap-3">
        <div>
          <div className="text-label">{term(p.name)}</div>
          <div className="text-caption text-muted">
            {term(p.category)} · {p.sku}
          </div>
        </div>
        <HoverCardStats
          stats={[
            { label: t("Price", "قیمت"), value: format.money(p.price) },
            { label: t("Stock", "موجودی"), value: format.count(p.stock) },
            { label: t("Reviews", "نظرها"), value: format.count(p.reviews) },
          ]}
        />
      </div>
    </HoverCard>
  );

  return (
    <>
      <PageHeader
        title={t("Products", "محصولات")}
        description={t(
          "Your catalogue. Change stock and visibility right in the list.",
          "فهرست کالاهای شما. موجودی و نمایش را همین‌جا تغییر دهید.",
        )}
        actions={
          <Button leadingIcon={<Plus />} render={<Link to="/products/new" />}>
            {t("Add product", "افزودن محصول")}
          </Button>
        }
      />
      <div className="grid gap-(--gap-bento) lg:grid-cols-[14rem_1fr]">
        <Card padding="compact" className="self-start max-lg:hidden [--radius-item:0.5rem]">
          <TreeView
            aria-label={t("Categories", "دسته‌ها")}
            nodes={tree}
            defaultExpandedIds={["all"]}
            selectedId={category}
            onSelect={setCategory}
          />
        </Card>

        <div className="grid content-start gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Select
              aria-label={t("Category", "دسته")}
              className="lg:hidden"
              options={[
                { value: "all", label: t("All categories", "همهٔ دسته‌ها") },
                ...CATEGORIES.map((c) => ({ value: c, label: term(c) })),
              ]}
              value={category}
              onValueChange={setCategory}
            />
            <div className="max-sm:hidden">
              <Select
                aria-label={t("Sort by", "مرتب‌سازی بر اساس")}
                options={SORTS.map((s) => ({ value: s.value, label: t(...s.label) }))}
                value={sort}
                onValueChange={setSort}
              />
            </div>
            <IconButton
              variant="soft"
              className="sm:hidden"
              icon={<ArrowDownUp />}
              aria-label={t("Sort", "مرتب‌سازی")}
              onClick={() => setSheet(true)}
            />
            <Popover
              title={t("Inline editing", "ویرایش در همین فهرست")}
              trigger={
                <IconButton
                  variant="ghost"
                  icon={<Info />}
                  aria-label={t("About editing", "دربارهٔ ویرایش")}
                />
              }
            >
              <PopoverText>
                {t(
                  "In the list view, click a stock number to change it, and switch a product off to hide it from the shop.",
                  "در نمای فهرست، روی عدد موجودی بزنید تا تغییرش دهید؛ با خاموش کردن کلید، محصول از فروشگاه پنهان می‌شود.",
                )}
              </PopoverText>
              <PopoverActions>
                <PopoverClose render={<Button size="sm" />}>{t("Got it", "متوجه شدم")}</PopoverClose>
              </PopoverActions>
            </Popover>
            <ToggleButtonGroup
              aria-label={t("View", "نما")}
              className="ms-auto"
              value={[view]}
              onValueChange={(v) => v[0] && setView(v[0] as "grid" | "list")}
            >
              <ToggleButton value="grid" leadingIcon={<LayoutGrid />}>
                {t("Grid", "شبکه‌ای")}
              </ToggleButton>
              <ToggleButton value="list" leadingIcon={<ListIcon />}>
                {t("List", "فهرستی")}
              </ToggleButton>
            </ToggleButtonGroup>
          </div>

          {loading ? (
            <Grid columns="auto">
              {Array.from({ length: 6 }, (_, i) => (
                <Card key={i}>
                  <div className="grid gap-3">
                    <Skeleton shape="block" height={120} />
                    <Skeleton shape="title" width="60%" />
                    <Skeleton width="40%" />
                  </div>
                </Card>
              ))}
            </Grid>
          ) : rows.length === 0 ? (
            <EmptyState
              icon={<PackageSearch />}
              title={t("No products here yet", "هنوز محصولی اینجا نیست")}
            />
          ) : view === "grid" ? (
            <Grid columns="auto">
              {rows.map((p) => (
                <Card
                  key={p.id}
                  interactive
                  render={<Link to={`/products/${p.id}`} />}
                  footer={
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label">{format.money(p.price)}</span>
                      {stockBadge(p)}
                    </div>
                  }
                >
                  <div className="grid gap-3">
                    <div className={`grid h-28 place-items-center rounded-item ${HUE[p.category] ?? ""}`}>
                      <span className="text-display-md opacity-40">{term(p.name).charAt(0)}</span>
                    </div>
                    <div>
                      <div className="text-label">{term(p.name)}</div>
                      <div className="text-caption text-muted">{term(p.category)}</div>
                    </div>
                    <Rating
                      value={p.rating}
                      readOnly
                      aria-label={t(`Rated ${p.rating} of 5`, `امتیاز ${format.count(p.rating)} از ۵`)}
                    />
                  </div>
                </Card>
              ))}
            </Grid>
          ) : (
            <Table aria-label={t("Products", "محصولات")} stackOnMobile>
              <TableHead>
                <TableRow>
                  <TableHeaderCell>{t("Product", "محصول")}</TableHeaderCell>
                  <TableHeaderCell>{t("Rating", "امتیاز")}</TableHeaderCell>
                  <TableHeaderCell align="end">{t("Price", "قیمت")}</TableHeaderCell>
                  <TableHeaderCell align="end">{t("Stock", "موجودی")}</TableHeaderCell>
                  <TableHeaderCell>{t("In shop", "در فروشگاه")}</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell primary label={t("Product", "محصول")}>
                      {nameWithCard(p)}
                    </TableCell>
                    <TableCell label={t("Rating", "امتیاز")}>
                      <Rating
                        value={p.rating}
                        readOnly
                        aria-label={t(`Rated ${p.rating} of 5`, `امتیاز ${format.count(p.rating)} از ۵`)}
                      />
                    </TableCell>
                    <TableCell align="end" label={t("Price", "قیمت")}>
                      {format.money(p.price)}
                    </TableCell>
                    <TableCell align="end" label={t("Stock", "موجودی")}>
                      <InlineEdit
                        aria-label={t(`Stock of ${p.name}`, `موجودی ${term(p.name)}`)}
                        type="number"
                        value={String(p.stock)}
                        validate={(v) =>
                          Number(v) >= 0 && Number.isInteger(Number(v))
                            ? undefined
                            : t("A whole number, 0 or more", "یک عدد کامل، ۰ یا بیشتر")
                        }
                        onSave={(v) => update(p.id, { stock: Number(v) })}
                      />
                    </TableCell>
                    <TableCell label={t("In shop", "در فروشگاه")}>
                      <Switch
                        aria-label={t(`Show ${p.name} in the shop`, `نمایش ${term(p.name)} در فروشگاه`)}
                        checked={p.published}
                        onCheckedChange={(published) => update(p.id, { published })}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>

      <BottomSheet open={sheet} onOpenChange={setSheet} title={t("Sort by", "مرتب‌سازی بر اساس")}>
        {SORTS.map((s) => (
          <BottomSheetItem
            key={s.value}
            onClick={() => {
              setSort(s.value);
              setSheet(false);
            }}
          >
            {t(...s.label)}
            {sort === s.value ? " ✓" : ""}
          </BottomSheetItem>
        ))}
      </BottomSheet>
    </>
  );
}
