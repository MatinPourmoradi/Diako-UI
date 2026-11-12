import { Link } from "react-router";
import { PageHeader } from "../components/page-header.tsx";

export function NotFoundPage() {
  return (
    <PageHeader
      overline="404"
      title="Page not found"
      description={
        <>
          This page does not exist.{" "}
          <Link to="/" className="text-link underline">
            Back to the overview
          </Link>
        </>
      }
    />
  );
}
