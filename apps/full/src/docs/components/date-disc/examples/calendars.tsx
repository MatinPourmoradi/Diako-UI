import { DateDisc } from "diakokit";

const TODAY = new Date();

export default function Calendars() {
  // The calendar follows the locale (Jalali for FA); pass `calendar` to choose one explicitly.
  return (
    <div className="flex flex-wrap items-center gap-8">
      <DateDisc date={TODAY} />
      <DateDisc date={TODAY} calendar="persian" />
      <DateDisc date={TODAY} size="sm" />
    </div>
  );
}
