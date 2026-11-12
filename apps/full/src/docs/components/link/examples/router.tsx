import { Link } from "@halo/ui";
import { Link as RouterLink } from "react-router";

export default function Router() {
  return (
    <>
      <Link render={<RouterLink to="/tokens" />}>Tokens page</Link>
      <Link href="#disabled" aria-disabled="true">
        Unavailable
      </Link>
    </>
  );
}
