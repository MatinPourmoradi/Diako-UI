import { Banner, Button } from "diakokit";
import { Megaphone, TriangleAlert } from "lucide-react";
import { useState } from "react";

export default function Banners() {
  const [shown, setShown] = useState(true);
  return (
    <div className="flex w-full flex-col gap-3">
      {shown ? (
        <Banner icon={<Megaphone />} onDismiss={() => setShown(false)}>
          Diako 2.0 is here. <a href="#whats-new">See what changed</a>
        </Banner>
      ) : (
        <Button size="sm" variant="ghost" className="self-start" onClick={() => setShown(true)}>
          Show the banner again
        </Button>
      )}
      <Banner tone="danger" role="alert" icon={<TriangleAlert />}>
        Sign-ins are degraded in EU regions. <a href="#status">Status page</a>
      </Banner>
      <Banner tone="brand" inset>
        Your trial ends in 5 days. <a href="#billing">Choose a plan</a>
      </Banner>
    </div>
  );
}
