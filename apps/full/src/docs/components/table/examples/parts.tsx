import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "diakokit";

const regions = Array.from({ length: 12 }, (_, i) => ({
  code: `eu-${["west", "central", "north"][i % 3]}-${Math.floor(i / 3) + 1}`,
  latency: 18 + i * 3,
  uptime: (99.99 - i * 0.01).toFixed(2),
}));

export default function Parts() {
  return (
    <Table aria-label="Regions" density="compact" maxHeight="18rem" className="w-full max-w-xl">
      <TableHead>
        <TableRow>
          <TableHeaderCell>Region</TableHeaderCell>
          <TableHeaderCell align="end">Latency</TableHeaderCell>
          <TableHeaderCell align="end">Uptime</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {regions.map((r) => (
          <TableRow key={r.code}>
            <TableCell>
              <span dir="ltr" className="font-mono text-code">
                {r.code}
              </span>
            </TableCell>
            <TableCell align="end">{r.latency} ms</TableCell>
            <TableCell align="end" muted>
              {r.uptime}%
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
