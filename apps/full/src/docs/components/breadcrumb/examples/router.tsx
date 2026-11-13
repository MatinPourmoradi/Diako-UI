import { Breadcrumb } from "@halo/ui";
import { Link } from "react-router";

export default function Router() {
  return (
    <Breadcrumb
      items={[{ label: "Docs", href: "/" }, { label: "Tokens", href: "/tokens" }, { label: "Breadcrumb" }]}
      renderLink={(item) => <Link to={item.href ?? "/"} />}
    />
  );
}
