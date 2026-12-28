import {
  Accordion,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Comment,
  CommentComposer,
  DataTable,
  DescriptionList,
  ErrorState,
  Grid,
  GridItem,
  Input,
  Link as DiakoLink,
  List,
  ListItem,
  PageHeader,
  ProfileHeader,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Timeline,
  TimelineGroup,
  TimelineItem,
  UserCell,
  type DataTableColumn,
} from "diakokit";
import { Calendar, Home, Mail, MapPin, Search, ShoppingBag, Star, Truck } from "lucide-react";
import { useState } from "react";
import { Link, Route, Routes, useParams } from "react-router";
import { OrderStatusBadge } from "../components/order-status.tsx";
import { customers, ordersOf, revenueOf, type Customer, type Order } from "../data/shop.ts";
import { plain, useFormat } from "../lib/format.ts";
import { useWords, type Words } from "../lib/words.ts";

export function CustomersPage() {
  return (
    <Routes>
      <Route index element={<CustomerList />} />
      <Route path=":id" element={<CustomerProfile />} />
    </Routes>
  );
}

function CustomerList() {
  const { t, term } = useWords();
  const format = useFormat();
  const [query, setQuery] = useState("");
  const q = plain(query);
  const rows = customers.filter(
    (c) => !q || plain(`${c.name} ${c.city} ${term(c.name)} ${term(c.city)}`).includes(q),
  );

  const columns: DataTableColumn<Customer>[] = [
    {
      id: "name",
      header: t("Customer", "مشتری"),
      primary: true,
      sortValue: (c) => term(c.name),
      cell: (c) => (
        <Link to={`/customers/${c.id}`} className="block rounded-item hover:opacity-80">
          <UserCell
            name={term(c.name)}
            meta={c.email}
            metaLtr
            size="sm"
            status={Number(c.id.slice(2)) % 4 === 0 ? "online" : undefined}
          />
        </Link>
      ),
    },
    {
      id: "city",
      header: t("City", "شهر"),
      sortValue: (c) => term(c.city),
      cell: (c) => term(c.city),
      muted: true,
    },
    {
      id: "orders",
      header: t("Orders", "سفارش‌ها"),
      align: "end",
      sortValue: (c) => ordersOf(c.id).length,
      cell: (c) => format.count(ordersOf(c.id).length),
    },
    {
      id: "spent",
      header: t("Spent", "جمع خرید"),
      align: "end",
      sortValue: (c) => revenueOf(ordersOf(c.id)),
      cell: (c) => format.money(revenueOf(ordersOf(c.id))),
    },
    {
      id: "joined",
      header: t("Joined", "عضویت"),
      sortValue: (c) => c.joined,
      cell: (c) => format.date(c.joined),
      muted: true,
    },
  ];

  return (
    <>
      <PageHeader
        title={t("Customers", "مشتریان")}
        description={t(
          `${format.count(customers.length)} people bought from you.`,
          `${format.count(customers.length)} نفر از شما خرید کرده‌اند.`,
        )}
        actions={
          <Input
            type="search"
            aria-label={t("Search customers", "جستجوی مشتریان")}
            placeholder={t("Name or city", "نام یا شهر")}
            leadingIcon={<Search />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        }
      />
      <DataTable
        aria-label={t("Customers", "مشتریان")}
        columns={columns}
        rows={rows}
        getRowId={(c) => c.id}
        defaultSort={{ column: "spent", direction: "desc" }}
        pageSize={10}
        density="relaxed"
        stackOnMobile
      />
    </>
  );
}

function CustomerProfile() {
  const { t, term } = useWords();
  const { id } = useParams();
  const format = useFormat();
  const customer = customers.find((c) => c.id === id);
  const [notes, setNotes] = useState<{ id: string; author: string; time: Words; text: Words }[]>([
    {
      id: "1",
      author: "Lena Weber",
      time: ["3 days ago", "۳ روز پیش"],
      text: [
        "Asked for gift wrapping on every order. Added to the profile.",
        "برای همهٔ سفارش‌ها بسته‌بندی هدیه خواست. در پروفایل ثبت شد.",
      ],
    },
  ]);

  if (!customer) {
    return (
      <ErrorState
        code="404"
        title={t("No customer with that number", "مشتری با این شماره پیدا نشد")}
        description={t("They may have deleted their account.", "شاید حساب خود را حذف کرده باشد.")}
        actions={
          <Button render={<Link to="/customers" />}>{t("Back to customers", "بازگشت به مشتریان")}</Button>
        }
      />
    );
  }

  const list = ordersOf(customer.id);
  const spent = revenueOf(list);
  const vip = spent > 500;

  const orderColumns: DataTableColumn<Order>[] = [
    {
      id: "id",
      header: t("Order", "سفارش"),
      primary: true,
      cell: (o) => <Link to={`/orders?order=${o.id.slice(1)}`}>{format.digits(o.id)}</Link>,
    },
    { id: "product", header: t("Product", "محصول"), cell: (o) => term(o.product.name), muted: true },
    { id: "status", header: t("Status", "وضعیت"), cell: (o) => <OrderStatusBadge status={o.status} /> },
    { id: "total", header: t("Total", "مبلغ"), align: "end", cell: (o) => format.money(o.total) },
  ];

  return (
    <>
      <Breadcrumb
        items={[{ label: t("Customers", "مشتریان"), href: "/customers" }, { label: term(customer.name) }]}
        renderLink={(item) => <Link to={item.href ?? "/"} />}
      />
      <ProfileHeader
        name={term(customer.name)}
        status={
          vip ? (
            <Badge tone="brand" icon={<Star />}>
              {t("VIP", "ویژه")}
            </Badge>
          ) : (
            <Badge variant="soft">{t("Customer", "مشتری")}</Badge>
          )
        }
        meta={[
          { icon: <Mail />, label: customer.email, ltr: true },
          { icon: <MapPin />, label: term(customer.city) },
          {
            icon: <Calendar />,
            label: t(`Since ${format.date(customer.joined)}`, `از ${format.date(customer.joined)}`),
          },
        ]}
        actions={
          <Button variant="secondary" leadingIcon={<Mail />} render={<a href={`mailto:${customer.email}`} />}>
            {t("Email", "ایمیل")}
          </Button>
        }
      />

      <Tabs defaultValue="overview" variant="pill">
        <TabList aria-label={t("Customer sections", "بخش‌های مشتری")}>
          <Tab value="overview">{t("Overview", "نمای کلی")}</Tab>
          <Tab value="orders" badge={format.count(list.length)}>
            {t("Orders", "سفارش‌ها")}
          </Tab>
          <Tab value="notes" badge={format.count(notes.length)}>
            {t("Notes", "یادداشت‌ها")}
          </Tab>
          <Tab value="activity">{t("Activity", "فعالیت‌ها")}</Tab>
        </TabList>

        <TabPanel value="overview">
          <Grid>
            <GridItem span={8}>
              <Card title={t("Details", "جزئیات")}>
                <DescriptionList
                  items={[
                    { label: t("Orders", "سفارش‌ها"), value: format.count(list.length) },
                    { label: t("Spent", "جمع خرید"), value: format.money(spent) },
                    {
                      label: t("Average order", "میانگین سفارش"),
                      value: format.money(list.length ? spent / list.length : 0),
                    },
                    {
                      label: t("Last order", "آخرین سفارش"),
                      value: list[0] ? format.date(list[0].placed) : "—",
                    },
                  ]}
                />
              </Card>
            </GridItem>
            <GridItem span={4}>
              <Card title={t("Addresses", "نشانی‌ها")}>
                <List aria-label={t("Addresses", "نشانی‌ها")}>
                  <ListItem
                    leading={<Home />}
                    title={t("Home", "خانه")}
                    description={t(
                      `12 Park Lane, ${customer.city}`,
                      `${term(customer.city)}، خیابان پارک، پلاک ۱۲`,
                    )}
                  />
                  <ListItem
                    leading={<Truck />}
                    title={t("Work", "محل کار")}
                    description={t(
                      `Unit 4, Harbour Road, ${customer.city}`,
                      `${term(customer.city)}، خیابان بندر، واحد ۴`,
                    )}
                  />
                </List>
              </Card>
            </GridItem>
            <GridItem span={12}>
              <Accordion
                variant="card"
                items={[
                  {
                    id: "consent",
                    title: t("Marketing consent", "اجازهٔ ارسال تبلیغ"),
                    content: t(
                      "Subscribed to the newsletter on sign-up. Can be changed by the customer only.",
                      "هنگام ثبت‌نام عضو خبرنامه شده است. فقط خود مشتری می‌تواند تغییرش دهد.",
                    ),
                  },
                  {
                    id: "privacy",
                    title: t("Data and privacy", "اطلاعات و حریم خصوصی"),
                    content: (
                      <>
                        {t(
                          "Export or delete this customer's data from",
                          "خروجی گرفتن یا حذف اطلاعات این مشتری در",
                        )}{" "}
                        <DiakoLink render={<Link to="/settings" />}>{t("Settings", "تنظیمات")}</DiakoLink>.
                      </>
                    ),
                  },
                ]}
              />
            </GridItem>
          </Grid>
        </TabPanel>

        <TabPanel value="orders">
          <DataTable
            aria-label={t(`Orders of ${customer.name}`, `سفارش‌های ${term(customer.name)}`)}
            columns={orderColumns}
            rows={list}
            getRowId={(o) => o.id}
            pageSize={8}
            stackOnMobile
          />
        </TabPanel>

        <TabPanel value="notes">
          <Card>
            <div className="grid gap-5">
              {notes.map((n) => (
                <Comment key={n.id} author={{ name: term(n.author) }} time={t(...n.time)}>
                  {t(...n.text)}
                </Comment>
              ))}
              <CommentComposer
                label={t("Add a note", "افزودن یادداشت")}
                placeholder={t("Only your team sees notes.", "یادداشت‌ها را فقط تیم شما می‌بیند.")}
                onSubmit={(text) =>
                  setNotes((list) => [
                    ...list,
                    {
                      id: String(list.length + 1),
                      author: "Sara Karimi",
                      time: ["Just now", "همین حالا"],
                      text: [text, text],
                    },
                  ])
                }
              />
            </div>
          </Card>
        </TabPanel>

        <TabPanel value="activity">
          <Card>
            <Timeline variant="compact" aria-label={t("Activity", "فعالیت‌ها")}>
              <TimelineGroup label={t("This month", "این ماه")}>
                {list.slice(0, 3).map((o) => (
                  <TimelineItem key={o.id} icon={<ShoppingBag />} time={format.date(o.placed)}>
                    {t(`Ordered ${o.product.name}`, `سفارش ${term(o.product.name)}`)}
                  </TimelineItem>
                ))}
              </TimelineGroup>
              <TimelineGroup label={t("Earlier", "پیش‌تر")}>
                <TimelineItem
                  icon={<Star />}
                  time={format.date(customer.joined)}
                  quote={t("Lovely quality, fast delivery.", "کیفیت عالی، ارسال سریع.")}
                >
                  {t("Left a 5-star review", "یک نظر ۵ ستاره نوشت")}
                </TimelineItem>
                <TimelineItem time={format.date(customer.joined)}>
                  {t("Created an account", "حساب کاربری ساخت")}
                </TimelineItem>
              </TimelineGroup>
            </Timeline>
          </Card>
        </TabPanel>
      </Tabs>
    </>
  );
}
