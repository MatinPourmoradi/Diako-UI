import { EmptyState, formatNumber, Grid, GridItem, PageHeader, StatCard, useLocale } from "diakokit";
import { Inbox } from "lucide-react";
import { useText } from "../text.ts";

/** Replace with your first real page. */
export function DashboardPage() {
  const text = useText();
  const locale = useLocale();
  return (
    <>
      <PageHeader title={text.dashboard} description={text.dashboardIntro} />
      <Grid>
        <GridItem span={4}>
          <StatCard label={text.users} value={formatNumber(0, locale)} />
        </GridItem>
        <GridItem span={4}>
          <StatCard label={text.orders} value={formatNumber(0, locale)} />
        </GridItem>
        <GridItem span={4}>
          <StatCard
            label={text.revenue}
            value={formatNumber(0, locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
          />
        </GridItem>
      </Grid>
      <EmptyState icon={<Inbox />} title={text.emptyTitle} description={text.emptyText} />
    </>
  );
}
