import { Badge, Button, List, ListItem, PageHeader, StatCard } from "diakokit";
import { useState } from "react";

const FIRST = [
  { id: 1042, customer: "Iris Chen", paid: true },
  { id: 1041, customer: "Noah Reed", paid: false },
  { id: 1040, customer: "Mia Lopez", paid: false },
];

export function OrdersPage() {
  const [orders, setOrders] = useState(FIRST);
  const add = () =>
    setOrders([{ id: 1040 + orders.length, customer: "New customer", paid: false }, ...orders]);
  const pay = (id: number) =>
    setOrders(orders.map((order) => (order.id === id ? { ...order, paid: !order.paid } : order)));

  return (
    <>
      <PageHeader
        title="Orders"
        actions={
          <Button variant="brand" onClick={add}>
            New order
          </Button>
        }
      />
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Orders" value={orders.length} />
        <StatCard label="Paid" value={orders.filter((order) => order.paid).length} />
      </div>
      <List variant="card" aria-label="Orders">
        {orders.map(({ id, customer, paid }) => (
          <ListItem
            key={id}
            title={customer}
            description={`#${id}`}
            end={<Badge tone={paid ? "success" : "warning"}>{paid ? "Paid" : "Waiting"}</Badge>}
            onClick={() => pay(id)}
          />
        ))}
      </List>
    </>
  );
}
