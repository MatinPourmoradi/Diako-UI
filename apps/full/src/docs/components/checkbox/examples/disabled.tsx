import { Checkbox } from "diakokit";

export default function Disabled() {
  return (
    <div className="flex flex-wrap gap-6">
      <Checkbox disabled label="Off" />
      <Checkbox disabled defaultChecked label="On" />
      <Checkbox disabled indeterminate label="Mixed" />
    </div>
  );
}
