import { EmptyState, Grid, GridItem, PageHeader, StatCard } from "diakokit";
import { Inbox } from "lucide-react";

/** Replace with your first real page. */
export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Your panel starts here." />
      <Grid>
        <GridItem span={4}>
          <StatCard label="Users" value="0" />
        </GridItem>
        <GridItem span={4}>
          <StatCard label="Orders" value="0" />
        </GridItem>
        <GridItem span={4}>
          <StatCard label="Revenue" value="$0" />
        </GridItem>
      </Grid>
      <EmptyState
        icon={<Inbox />}
        title="Nothing here yet"
        description="Add pages in src/pages and link them from src/layout/panel-layout.tsx."
      />
    </>
  );
}
