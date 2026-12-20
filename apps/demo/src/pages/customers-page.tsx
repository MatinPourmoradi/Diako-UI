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
import { useFormat } from "../lib/format.ts";

export function CustomersPage() {
  return (
    <Routes>
      <Route index element={<CustomerList />} />
      <Route path=":id" element={<CustomerProfile />} />
    </Routes>
  );
}

function CustomerList() {
  const format = useFormat();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const rows = customers.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q),
  );

  const columns: DataTableColumn<Customer>[] = [
    {
      id: "name",
      header: "Customer",
      primary: true,
      sortValue: (c) => c.name,
      cell: (c) => (
        <Link to={`/customers/${c.id}`} className="block rounded-item hover:opacity-80">
          <UserCell
            name={c.name}
            meta={c.email}
            metaLtr
            size="sm"
            status={Number(c.id.slice(2)) % 4 === 0 ? "online" : undefined}
          />
        </Link>
      ),
    },
    { id: "city", header: "City", sortValue: (c) => c.city, cell: (c) => c.city, muted: true },
    {
      id: "orders",
      header: "Orders",
      align: "end",
      sortValue: (c) => ordersOf(c.id).length,
      cell: (c) => format.count(ordersOf(c.id).length),
    },
    {
      id: "spent",
      header: "Spent",
      align: "end",
      sortValue: (c) => revenueOf(ordersOf(c.id)),
      cell: (c) => format.money(revenueOf(ordersOf(c.id))),
    },
    {
      id: "joined",
      header: "Joined",
      sortValue: (c) => c.joined,
      cell: (c) => format.date(c.joined),
      muted: true,
    },
  ];

  return (
    <>
      <PageHeader
        title="Customers"
        description={`${format.count(customers.length)} people bought from you.`}
        actions={
          <Input
            type="search"
            aria-label="Search customers"
            placeholder="Name or city"
            leadingIcon={<Search />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        }
      />
      <DataTable
        aria-label="Customers"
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
  const { id } = useParams();
  const format = useFormat();
  const customer = customers.find((c) => c.id === id);
  const [notes, setNotes] = useState([
    {
      id: "1",
      author: "Lena Weber",
      time: "3 days ago",
      text: "Asked for gift wrapping on every order. Added to her profile.",
    },
  ]);

  if (!customer) {
    return (
      <ErrorState
        code="404"
        title="No customer with that number"
        description="They may have deleted their account."
        actions={<Button render={<Link to="/customers" />}>Back to customers</Button>}
      />
    );
  }

  const list = ordersOf(customer.id);
  const spent = revenueOf(list);
  const vip = spent > 500;

  const orderColumns: DataTableColumn<Order>[] = [
    {
      id: "id",
      header: "Order",
      primary: true,
      cell: (o) => <Link to={`/orders?order=${o.id.slice(1)}`}>{o.id}</Link>,
    },
    { id: "product", header: "Product", cell: (o) => o.product.name, muted: true },
    { id: "status", header: "Status", cell: (o) => <OrderStatusBadge status={o.status} /> },
    { id: "total", header: "Total", align: "end", cell: (o) => format.money(o.total) },
  ];

  return (
    <>
      <Breadcrumb
        items={[{ label: "Customers", href: "/customers" }, { label: customer.name }]}
        renderLink={(item) => <Link to={item.href ?? "/"} />}
      />
      <ProfileHeader
        name={customer.name}
        status={
          vip ? (
            <Badge tone="brand" icon={<Star />}>
              VIP
            </Badge>
          ) : (
            <Badge variant="soft">Customer</Badge>
          )
        }
        meta={[
          { icon: <Mail />, label: customer.email, ltr: true },
          { icon: <MapPin />, label: customer.city },
          { icon: <Calendar />, label: `Since ${format.date(customer.joined)}` },
        ]}
        actions={
          <Button variant="secondary" leadingIcon={<Mail />} render={<a href={`mailto:${customer.email}`} />}>
            Email
          </Button>
        }
      />

      <Tabs defaultValue="overview" variant="pill">
        <TabList aria-label="Customer sections">
          <Tab value="overview">Overview</Tab>
          <Tab value="orders" badge={format.count(list.length)}>
            Orders
          </Tab>
          <Tab value="notes" badge={format.count(notes.length)}>
            Notes
          </Tab>
          <Tab value="activity">Activity</Tab>
        </TabList>

        <TabPanel value="overview">
          <Grid>
            <GridItem span={8}>
              <Card title="Details">
                <DescriptionList
                  items={[
                    { label: "Orders", value: format.count(list.length) },
                    { label: "Spent", value: format.money(spent) },
                    { label: "Average order", value: format.money(list.length ? spent / list.length : 0) },
                    { label: "Last order", value: list[0] ? format.date(list[0].placed) : "—" },
                  ]}
                />
              </Card>
            </GridItem>
            <GridItem span={4}>
              <Card title="Addresses">
                <List aria-label="Addresses">
                  <ListItem leading={<Home />} title="Home" description={`12 Park Lane, ${customer.city}`} />
                  <ListItem
                    leading={<Truck />}
                    title="Work"
                    description={`Unit 4, Harbour Road, ${customer.city}`}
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
                    title: "Marketing consent",
                    content: "Subscribed to the newsletter on sign-up. Can be changed by the customer only.",
                  },
                  {
                    id: "privacy",
                    title: "Data and privacy",
                    content: (
                      <>
                        Export or delete this customer's data from{" "}
                        <DiakoLink render={<Link to="/settings" />}>Settings</DiakoLink>.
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
            aria-label={`Orders of ${customer.name}`}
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
                <Comment key={n.id} author={{ name: n.author }} time={n.time}>
                  {n.text}
                </Comment>
              ))}
              <CommentComposer
                label="Add a note"
                placeholder="Only your team sees notes."
                onSubmit={(text) =>
                  setNotes((list) => [
                    ...list,
                    { id: String(list.length + 1), author: "Sara Karimi", time: "Just now", text },
                  ])
                }
              />
            </div>
          </Card>
        </TabPanel>

        <TabPanel value="activity">
          <Card>
            <Timeline variant="compact" aria-label="Activity">
              <TimelineGroup label="This month">
                {list.slice(0, 3).map((o) => (
                  <TimelineItem key={o.id} icon={<ShoppingBag />} time={format.date(o.placed)}>
                    Ordered {o.product.name}
                  </TimelineItem>
                ))}
              </TimelineGroup>
              <TimelineGroup label="Earlier">
                <TimelineItem
                  icon={<Star />}
                  time={format.date(customer.joined)}
                  quote="Lovely quality, fast delivery."
                >
                  Left a 5-star review
                </TimelineItem>
                <TimelineItem time={format.date(customer.joined)}>Created an account</TimelineItem>
              </TimelineGroup>
            </Timeline>
          </Card>
        </TabPanel>
      </Tabs>
    </>
  );
}
