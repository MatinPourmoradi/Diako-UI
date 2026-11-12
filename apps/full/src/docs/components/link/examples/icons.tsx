import { Link } from "@halo/ui";
import { ArrowRight } from "lucide-react";

export default function Icons() {
  return (
    <>
      <Link href="#reports" trailingIcon={<ArrowRight className="rtl:-scale-x-100" />}>
        Open reports
      </Link>
      {/* External links open a new tab and say so to screen readers. */}
      <Link href="https://base-ui.com" external>
        Base UI
      </Link>
    </>
  );
}
