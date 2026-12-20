import { Gauge } from "diakokit";

export default function Thresholds() {
  return (
    <div className="flex flex-wrap gap-8">
      <Gauge value={84} label="Compliance" thresholds={{ warning: 80, danger: 60 }} />
      <Gauge value={76} label="Capacity" thresholds={{ warning: 70, danger: 90 }} />
      <Gauge
        value={4.2}
        min={0}
        max={5}
        label="Error rate"
        thresholds={{ warning: 2, danger: 4 }}
        formatValue={(v) => `${v}%`}
      />
    </div>
  );
}
