import { Kbd } from "@halo/ui";

export default function InText() {
  return (
    <div className="flex flex-col gap-3 text-body text-secondary">
      <p>
        Press <Kbd keys={["Mod", "K"]} /> to search, or <Kbd keys="?" aria-label="Question mark" /> for all
        shortcuts.
      </p>
      {/* Keys stay left-to-right inside Persian text. */}
      <p dir="rtl" lang="fa">
        برای جستجو <Kbd keys={["Mod", "K"]} /> را بزنید.
      </p>
    </div>
  );
}
