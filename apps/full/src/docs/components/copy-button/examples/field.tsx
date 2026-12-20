import { CopyButton } from "diakokit";

export default function Field() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <CopyButton showValue value="hl_live_51Nf8Q2bX7kLmP0qRsT9vWyZ" />
      <CopyButton
        showValue
        wrap
        value="https://app.example.com/invite/7f3c2a91-4b8e-4d0a-9c6f-1e2d3b4a5c6d"
      />
    </div>
  );
}
