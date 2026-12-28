import { Button, EmptyState } from "diakokit";
import { SearchX } from "lucide-react";
import { Link } from "react-router";
import { useText } from "../text.ts";

export function NotFoundPage() {
  const text = useText();
  return (
    <EmptyState
      icon={<SearchX />}
      title={text.notFound}
      description={text.notFoundText}
      actions={<Button render={<Link to="/" />}>{text.backToDashboard}</Button>}
    />
  );
}
