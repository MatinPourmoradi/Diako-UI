import { Button, OrbitGauge, formatPercent, useLocale } from "diakokit";
import { useState } from "react";

export default function Gauges() {
  const locale = useLocale();
  const [coverage, setCoverage] = useState(84);
  // The arc draws from 0 the first time it is seen, then eases to each new value.
  return (
    <div className="flex flex-wrap items-center gap-8">
      <OrbitGauge value={coverage} display={formatPercent(coverage, locale)} label="Coverage" />
      <OrbitGauge size="sm" value={62} display={formatPercent(62, locale)} label="Growth" />
      <Button variant="secondary" size="sm" onClick={() => setCoverage((v) => (v === 84 ? 46 : 84))}>
        Change coverage
      </Button>
    </div>
  );
}
