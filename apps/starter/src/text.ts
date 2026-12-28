import { useLocale } from "diakokit";

const en = {
  panel: "Panel",
  main: "Main",
  overview: "Overview",
  account: "Account",
  yourName: "Your Name",
  dashboard: "Dashboard",
  dashboardIntro: "Your panel starts here.",
  users: "Users",
  orders: "Orders",
  revenue: "Revenue",
  emptyTitle: "Nothing here yet",
  emptyText: "Add pages in src/pages and link them from src/layout/panel-layout.tsx.",
  signIn: "Sign in",
  signInIntro: "Use your work email to continue.",
  signOut: "Sign out",
  email: "Email",
  password: "Password",
  notFound: "Page not found",
  notFoundText: "The address may be mistyped, or the page has moved.",
  backToDashboard: "Back to dashboard",
  lightTheme: "Switch to light theme",
  darkTheme: "Switch to dark theme",
};

const fa: typeof en = {
  panel: "پنل",
  main: "اصلی",
  overview: "نمای کلی",
  account: "حساب کاربری",
  yourName: "نام شما",
  dashboard: "داشبورد",
  dashboardIntro: "پنل شما از اینجا شروع می‌شود.",
  users: "کاربران",
  orders: "سفارش‌ها",
  revenue: "درآمد",
  emptyTitle: "هنوز چیزی اینجا نیست",
  emptyText: "صفحه‌های خود را بسازید و به منوی کناری اضافه کنید.",
  signIn: "ورود",
  signInIntro: "با ایمیل کاری خود وارد شوید.",
  signOut: "خروج",
  email: "ایمیل",
  password: "رمز عبور",
  notFound: "صفحه پیدا نشد",
  notFoundText: "شاید نشانی اشتباه نوشته شده، یا صفحه جابه‌جا شده است.",
  backToDashboard: "بازگشت به داشبورد",
  lightTheme: "رفتن به تم روشن",
  darkTheme: "رفتن به تم تیره",
};

/** The panel's own words, in the language the visitor chose. One language only? Keep `en` and return it. */
export const useText = () => (useLocale() === "fa" ? fa : en);
