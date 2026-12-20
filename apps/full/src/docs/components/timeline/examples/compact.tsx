import { Timeline, TimelineGroup, TimelineItem } from "diakokit";

export default function Compact() {
  return (
    <Timeline variant="compact" aria-label="Deploys" className="w-full max-w-md">
      <TimelineGroup label="Today">
        <TimelineItem tone="danger" time="11:05">
          Deploy <b>#482</b> failed on staging
        </TimelineItem>
        <TimelineItem time="10:51">
          Deploy <b>#481</b> finished
        </TimelineItem>
      </TimelineGroup>
      <TimelineGroup label="Yesterday">
        <TimelineItem time="18:20">
          Deploy <b>#480</b> finished
        </TimelineItem>
        <TimelineItem time="16:02">
          Deploy <b>#479</b> finished
        </TimelineItem>
      </TimelineGroup>
    </Timeline>
  );
}
