import { Tab, TabList, Tabs } from "diakokit";

const SIZES = ["sm", "md", "lg"] as const;

export default function Sizes() {
  return (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <Tabs key={size} variant="solid" size={size} defaultValue="week">
          <TabList aria-label={`Size ${size}`}>
            <Tab value="day">Day</Tab>
            <Tab value="week">Week</Tab>
            <Tab value="month">Month</Tab>
          </TabList>
        </Tabs>
      ))}
    </div>
  );
}
