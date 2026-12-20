import { Code } from "diakokit";

export default function Inline() {
  return (
    <div className="grid gap-2 text-body">
      <p>
        Set <Code>maxLines</Code> to cap the height, or pass <Code>language="text"</Code> for logs.
      </p>
      <p dir="rtl" lang="fa">
        برای خاموش کردن رنگ‌ها مقدار <Code>language="text"</Code> را بدهید.
      </p>
    </div>
  );
}
