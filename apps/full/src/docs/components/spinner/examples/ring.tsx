import { Spinner } from "diakokit";

export default function Ring() {
  return (
    <>
      <Spinner aria-label="Loading sessions" />
      <Spinner size="lg" aria-label="Loading report" />
      <Spinner size="lg" tone="brand" aria-label="Loading chart" />
    </>
  );
}
