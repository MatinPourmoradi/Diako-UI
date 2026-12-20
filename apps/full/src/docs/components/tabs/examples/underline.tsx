import { Tab, TabList, TabPanel, Tabs } from "diakokit";
import { useState } from "react";

export default function Underline() {
  const [tab, setTab] = useState("overview");
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabList aria-label="Project">
        <Tab value="overview">Overview</Tab>
        <Tab value="activity" badge={12}>
          Activity
        </Tab>
        <Tab value="members">Members</Tab>
        <Tab value="billing" disabled>
          Billing
        </Tab>
      </TabList>
      <TabPanel value="overview" className="text-body-sm text-secondary">
        Summary of the project and its latest figures.
      </TabPanel>
      <TabPanel value="activity" className="text-body-sm text-secondary">
        Twelve events since your last visit.
      </TabPanel>
      <TabPanel value="members" className="text-body-sm text-secondary">
        Everyone with access to this project.
      </TabPanel>
    </Tabs>
  );
}
