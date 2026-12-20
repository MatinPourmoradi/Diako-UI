import { Button, IconButton, Input, Tour } from "diakokit";
import { Bell, Search } from "lucide-react";
import { useRef, useState } from "react";

export default function ProductTour() {
  const [open, setOpen] = useState(false);
  const search = useRef<HTMLDivElement>(null);
  const bell = useRef<HTMLButtonElement>(null);
  const create = useRef<HTMLButtonElement>(null);

  return (
    <div className="grid w-full gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div ref={search} className="rounded-full">
          <Input variant="soft" placeholder="Search" leadingIcon={<Search />} aria-label="Search" />
        </div>
        <IconButton ref={bell} variant="soft" icon={<Bell />} aria-label="Notifications" />
        <Button ref={create}>New order</Button>
      </div>
      <Button variant="soft" className="justify-self-start" onClick={() => setOpen(true)}>
        Start the tour
      </Button>
      <Tour
        open={open}
        onOpenChange={setOpen}
        steps={[
          {
            id: "search",
            target: search,
            title: "Find anything",
            description: "Search orders, customers and devices from here.",
          },
          {
            id: "bell",
            target: bell,
            title: "Stay in the loop",
            description: "New requests and mentions land in your notifications.",
          },
          {
            id: "create",
            target: create,
            title: "Create an order",
            description: "Start a new order in two steps.",
          },
        ]}
      />
    </div>
  );
}
