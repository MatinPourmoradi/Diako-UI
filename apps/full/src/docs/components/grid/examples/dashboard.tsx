import { Card, Grid, GridItem, StatCard } from "diakokit";

const KPIS = [
  {
    label: "Revenue",
    value: 48210,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
  },
  { label: "Orders", value: 1284 },
  { label: "Customers", value: 932 },
  { label: "Refunds", value: 17 },
] as const;

export default function Dashboard() {
  return (
    <Grid className="w-full">
      {KPIS.map((kpi) => (
        <GridItem key={kpi.label} span={3}>
          <StatCard label={kpi.label} value={kpi.value} format={"format" in kpi ? kpi.format : undefined} />
        </GridItem>
      ))}
      <GridItem span={8}>
        <Card title="Sales" description="span 8" className="h-full min-h-40" />
      </GridItem>
      <GridItem span={4}>
        <Card title="Top products" description="span 4" className="h-full min-h-40" />
      </GridItem>
    </Grid>
  );
}
