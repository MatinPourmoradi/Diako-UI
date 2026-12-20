import { Button } from "diakokit";
import { Link } from "react-router";

export default function AsLink() {
  return (
    <>
      {/* `render` swaps the element and keeps Button's look and behaviour. */}
      <Button variant="secondary" render={<Link to="/tokens" />}>
        Open tokens
      </Button>
      <Button variant="ghost" render={<a href="https://base-ui.com" target="_blank" rel="noreferrer" />}>
        Base UI docs
      </Button>
    </>
  );
}
