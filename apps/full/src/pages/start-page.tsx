import { PageHeader } from "../components/page-header.tsx";
import { Start } from "../components/start-steps.tsx";

export function StartPage() {
  return (
    <div className="flex flex-col gap-(--gap-bento)">
      <PageHeader
        overline="Docs"
        title="Getting started"
        description="Start a new panel with everything in place, or add Diako UI to a project you already have."
      />
      <Start />
    </div>
  );
}
