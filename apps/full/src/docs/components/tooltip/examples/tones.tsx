import { Button, Tooltip } from "diakokit";

const TONES = ["default", "brand", "success", "warning", "danger", "info"] as const;

export default function Tones() {
  return (
    <>
      {TONES.map((tone) => (
        <Tooltip key={tone} content={`A ${tone} tooltip`} tone={tone} arrow delay={0}>
          <Button size="sm" variant="secondary">
            {tone}
          </Button>
        </Tooltip>
      ))}
    </>
  );
}
