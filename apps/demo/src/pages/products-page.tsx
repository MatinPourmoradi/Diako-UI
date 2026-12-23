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
  type TreeNode,
} from "diakokit";
import { ArrowDownUp, Info, LayoutGrid, List as ListIcon, PackageSearch, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router";
import { CATEGORIES, products as allProducts, type Product } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";
import { ProductEditor } from "./product-editor.tsx";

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
const SORTS: { value: Sort; label: string }[] = [
  { value: "name", label: "Name" },
  { value: "price", label: "Price" },
  { value: "stock", label: "Stock" },
  { value: "rating", label: "Rating" },
];

const TREE: TreeNode[] = [
  {
    id: "all",
    label: "All products",
    meta: String(allProducts.length),
    children: CATEGORIES.map((c) => ({
      id: c,
      label: c,
      meta: String(allProducts.filter((p) => p.category === c).length),
    })),
  },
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
  const format = useFormat();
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

  const update = (id: string, patch: Partial<Product>) =>
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));

  const rows = products
    .filter((p) => category === "all" || p.category === category)
    .toSorted((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : b[sort] - a[sort]));

  const stockBadge = (p: Product) =>
    p.stock === 0 ? (
      <Badge tone="danger" variant="soft">
        Sold out
      </Badge>
    ) : p.stock < 8 ? (
      <Badge tone="warning" variant="soft">
        {format.count(p.stock)} left
      </Badge>
    ) : (
      <Badge tone="success" variant="soft">
        In stock
      </Badge>
    );

  const nameWithCard = (p: Product) => (
    <HoverCard
      trigger={
        <Link to={`/products/${p.id}`} className="font-medium text-primary hover:underline">
          {p.name}
        </Link>
      }
    >
      <div className="grid gap-3">
        <div>
          <div className="text-label">{p.name}</div>
          <div className="text-caption text-muted">
            {p.category} · {p.sku}
          </div>
        </div>
        <HoverCardStats
          stats={[
            { label: "Price", value: format.money(p.price) },
            { label: "Stock", value: format.count(p.stock) },
            { label: "Reviews", value: format.count(p.reviews) },
          ]}
        />
      </div>
    </HoverCard>
  );

  return (
    <>
      <PageHeader
        title="Products"
        description="Your catalogue. Change stock and visibility right in the list."
        actions={
          <Button leadingIcon={<Plus />} render={<Link to="/products/new" />}>
            Add product
          </Button>
        }
      />
      <div className="grid gap-(--gap-bento) lg:grid-cols-[14rem_1fr]">
        <Card padding="compact" className="self-start max-lg:hidden [--radius-item:0.5rem]">
          <TreeView
            aria-label="Categories"
            nodes={TREE}
            defaultExpandedIds={["all"]}
            selectedId={category}
            onSelect={setCategory}
          />
        </Card>

        <div className="grid content-start gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Select
              aria-label="Category"
              className="lg:hidden"
              options={[
                { value: "all", label: "All categories" },
                ...CATEGORIES.map((c) => ({ value: c, label: c })),
              ]}
              value={category}
              onValueChange={setCategory}
            />
            <div className="max-sm:hidden">
              <Select aria-label="Sort by" options={SORTS} value={sort} onValueChange={setSort} />
            </div>
            <IconButton
              variant="soft"
              className="sm:hidden"
              icon={<ArrowDownUp />}
              aria-label="Sort"
              onClick={() => setSheet(true)}
            />
            <Popover
              title="Inline editing"
              trigger={<IconButton variant="ghost" icon={<Info />} aria-label="About editing" />}
            >
              <PopoverText>
                In the list view, click a stock number to change it, and switch a product off to hide it from
                the shop.
              </PopoverText>
              <PopoverActions>
                <PopoverClose render={<Button size="sm" />}>Got it</PopoverClose>
              </PopoverActions>
            </Popover>
            <ToggleButtonGroup
              aria-label="View"
              className="ms-auto"
              value={[view]}
              onValueChange={(v) => v[0] && setView(v[0] as "grid" | "list")}
            >
              <ToggleButton value="grid" leadingIcon={<LayoutGrid />}>
                Grid
              </ToggleButton>
              <ToggleButton value="list" leadingIcon={<ListIcon />}>
                List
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
            <EmptyState icon={<PackageSearch />} title="No products here yet" />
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
                      <span className="text-display-md opacity-40">{p.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="text-label">{p.name}</div>
                      <div className="text-caption text-muted">{p.category}</div>
                    </div>
                    <Rating value={p.rating} readOnly aria-label={`Rated ${p.rating} of 5`} />
                  </div>
                </Card>
              ))}
            </Grid>
          ) : (
            <Table aria-label="Products" stackOnMobile>
              <TableHead>
                <TableRow>
                  <TableHeaderCell>Product</TableHeaderCell>
                  <TableHeaderCell>Rating</TableHeaderCell>
                  <TableHeaderCell align="end">Price</TableHeaderCell>
                  <TableHeaderCell align="end">Stock</TableHeaderCell>
                  <TableHeaderCell>In shop</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell primary label="Product">
                      {nameWithCard(p)}
                    </TableCell>
                    <TableCell label="Rating">
                      <Rating value={p.rating} readOnly aria-label={`Rated ${p.rating} of 5`} />
                    </TableCell>
                    <TableCell align="end" label="Price">
                      {format.money(p.price)}
                    </TableCell>
                    <TableCell align="end" label="Stock">
                      <InlineEdit
                        aria-label={`Stock of ${p.name}`}
                        type="number"
                        value={String(p.stock)}
                        validate={(v) =>
                          Number(v) >= 0 && Number.isInteger(Number(v))
                            ? undefined
                            : "A whole number, 0 or more"
                        }
                        onSave={(v) => update(p.id, { stock: Number(v) })}
                      />
                    </TableCell>
                    <TableCell label="In shop">
                      <Switch
                        aria-label={`Show ${p.name} in the shop`}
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

      <BottomSheet open={sheet} onOpenChange={setSheet} title="Sort by">
        {SORTS.map((s) => (
          <BottomSheetItem
            key={s.value}
            onClick={() => {
              setSort(s.value);
              setSheet(false);
            }}
          >
            {s.label}
            {sort === s.value ? " ✓" : ""}
          </BottomSheetItem>
        ))}
      </BottomSheet>
    </>
  );
}
