import { Button, CtaButton, PromoTile } from "diakokit";
import { useState } from "react";

export default function Promos() {
  const [shown, setShown] = useState(true);
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) sm:grid-cols-2">
      {shown ? (
        <PromoTile
          title="Turn on two-step approval"
          description="High-risk elevations wait for a second approver."
          cta={
            <CtaButton tone="accent" size="md">
              Enable
            </CtaButton>
          }
          onDismiss={() => setShown(false)}
        />
      ) : (
        <Button
          variant="secondary"
          className="self-center justify-self-center"
          onClick={() => setShown(true)}
        >
          Show the promo again
        </Button>
      )}
      <PromoTile
        tone="ink"
        title="Finish setting up"
        description="Invite two admins to share approvals."
        cta={
          <CtaButton tone="accent" size="md">
            Invite
          </CtaButton>
        }
      />
    </div>
  );
}
