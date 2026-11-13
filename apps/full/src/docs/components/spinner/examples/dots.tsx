import { Spinner } from "halokit";

export default function Dots() {
  return (
    <>
      <Spinner variant="dots" aria-label="Generating summary" />
      <Spinner variant="dots" tone="brand" label="Assistant is typing" />
    </>
  );
}
