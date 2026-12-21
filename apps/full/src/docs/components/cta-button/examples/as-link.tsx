import { CtaButton } from "diakokit";
import { Link } from "react-router";

export default function AsLink() {
  return <CtaButton render={<Link to="/components/hero-band" />}>See HeroBand</CtaButton>;
}
