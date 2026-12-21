import { Tab, TabList, Tabs } from "diakokit";

const TONES = ["default", "brand", "success", "warning", "danger", "info"] as const;

export default function Tones() {
  return (
    <div className="flex flex-col gap-3">
      {TONES.map((tone) => (
        <Tabs key={tone} variant="bordered" tone={tone} defaultValue="a" size="sm">
          <TabList aria-label={`${tone} tabs`}>
            <Tab value="a">{tone}</Tab>
            <Tab value="b">Second</Tab>
            <Tab value="c">Third</Tab>
          </TabList>
        </Tabs>
      ))}
    </div>
  );
}
