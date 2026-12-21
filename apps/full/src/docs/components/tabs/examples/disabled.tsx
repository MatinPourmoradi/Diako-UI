import { Tab, TabList, Tabs } from "diakokit";

export default function Disabled() {
  return (
    <Tabs variant="pill" defaultValue="general">
      <TabList aria-label="Settings">
        <Tab value="general">General</Tab>
        <Tab value="billing" disabled>
          Billing
        </Tab>
        <Tab value="team">Team</Tab>
      </TabList>
    </Tabs>
  );
}
