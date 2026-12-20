import { Spinner } from "diakokit";

export default function WithLabel() {
  // A visible label is also the accessible name.
  return <Spinner label="Loading sessions" />;
}
