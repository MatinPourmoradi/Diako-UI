import { Tab, TabList, Tabs } from "diakokit";

const VARIANTS = ["underline", "pill", "solid", "bordered"] as const;

export default function VariantsAll() {
  return (
    <div className="flex flex-col gap-6">
      {VARIANTS.map((variant) => (
        <Tabs key={variant} variant={variant} defaultValue="overview">
          <TabList aria-label={`${variant} tabs`}>
            <Tab value="overview">Overview</Tab>
            <Tab value="activity">Activity</Tab>
            <Tab value="settings">Settings</Tab>
          </TabList>
        </Tabs>
      ))}
    </div>
  );
}
