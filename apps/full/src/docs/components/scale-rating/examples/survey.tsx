import { Button, ScaleRating, Tile } from "@halo/ui";
import { useState } from "react";

const QUESTION = "How easy was it to approve this request?";

export default function Survey() {
  const [rating, setRating] = useState<number>();
  const [sent, setSent] = useState(false);
  return (
    <Tile className="w-full max-w-sm">
      {sent ? (
        // Submitting swaps the tile to a thank-you line.
        <p className="text-body-lg">Thanks, that helps us improve approvals.</p>
      ) : (
        <>
          <p className="text-label-lg">{QUESTION}</p>
          <ScaleRating
            aria-label={QUESTION}
            value={rating}
            onValueChange={setRating}
            labels={["Very hard", "Hard", "Okay", "Easy", "Very easy"]}
            minLabel="Very hard"
            maxLabel="Very easy"
          />
          <Button
            size="sm"
            disabled={rating === undefined}
            onClick={() => setSent(true)}
            className="self-start"
          >
            Send
          </Button>
        </>
      )}
    </Tile>
  );
}
