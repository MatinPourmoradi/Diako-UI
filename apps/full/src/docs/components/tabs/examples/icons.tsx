import { Tab, TabList, Tabs } from "diakokit";
import { Image, Music, Video } from "lucide-react";

export default function Icons() {
  return (
    <Tabs defaultValue="photos">
      <TabList aria-label="Media">
        <Tab value="photos" icon={<Image />} badge={128}>
          Photos
        </Tab>
        <Tab value="music" icon={<Music />} badge={12}>
          Music
        </Tab>
        <Tab value="videos" icon={<Video />}>
          Videos
        </Tab>
      </TabList>
    </Tabs>
  );
}
