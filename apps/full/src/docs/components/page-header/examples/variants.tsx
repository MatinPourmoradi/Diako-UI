import { Breadcrumb, Button, PageHeader, Tab, TabList, Tabs } from "diakokit";
import { Download, Plus } from "lucide-react";

export default function Variants() {
  return (
    <div className="flex w-full flex-col gap-8 rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento)">
      <PageHeader
        breadcrumb={<Breadcrumb items={[{ label: "Dashboard", href: "#" }, { label: "Invoices" }]} />}
        title="Invoices"
        description="Every invoice across your workspaces, newest first."
        actions={
          <>
            <Button variant="secondary" leadingIcon={<Download />}>
              Export
            </Button>
            <Button leadingIcon={<Plus />}>New invoice</Button>
          </>
        }
      />
      <div className="flex flex-col gap-4">
        <PageHeader plain title="Sara Ahmadi" description="Customer since March 2024" />
        <Tabs defaultValue="overview">
          <TabList aria-label="Customer">
            <Tab value="overview">Overview</Tab>
            <Tab value="invoices">Invoices</Tab>
            <Tab value="notes">Notes</Tab>
          </TabList>
        </Tabs>
      </div>
    </div>
  );
}
