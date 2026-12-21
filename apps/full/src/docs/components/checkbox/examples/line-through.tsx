import { Checkbox } from "diakokit";

const TASKS = ["Invite your team", "Connect a data source", "Publish the first report"];

export default function LineThrough() {
  return (
    <div className="flex flex-col gap-3">
      {TASKS.map((task, index) => (
        <Checkbox key={task} lineThrough tone="success" defaultChecked={index === 0} label={task} />
      ))}
    </div>
  );
}
