import { Button, ErrorState } from "diakokit";
import { Link } from "react-router";
import { useWords } from "../lib/words.ts";

export function NotFoundPage() {
  const { t } = useWords();
  return (
    <ErrorState
      code="404"
      title={t("Page not found", "صفحه پیدا نشد")}
      description={t(
        "The address may be mistyped, or the page has moved.",
        "شاید نشانی اشتباه نوشته شده، یا صفحه جابه‌جا شده است.",
      )}
      actions={<Button render={<Link to="/" />}>{t("Back to dashboard", "بازگشت به داشبورد")}</Button>}
    />
  );
}
