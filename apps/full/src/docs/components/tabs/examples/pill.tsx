import { Tab, TabList, TabPanel, Tabs } from "@halo/ui";

export default function Pill() {
  return (
    <Tabs variant="pill" defaultValue="week">
      <TabList aria-label="Report range">
        <Tab value="day">Today</Tab>
        <Tab value="week">This week</Tab>
        <Tab value="month">This month</Tab>
      </TabList>
      <TabPanel value="day" className="text-body-sm text-secondary">
        Orders placed today.
      </TabPanel>
      <TabPanel value="week" className="text-body-sm text-secondary">
        Orders over the last seven days.
      </TabPanel>
      <TabPanel value="month" className="text-body-sm text-secondary">
        Orders this calendar month.
      </TabPanel>
    </Tabs>
  );
}
