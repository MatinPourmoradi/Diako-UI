import { CtaButton, HeroBand } from "diakokit";

export default function Persian() {
  return (
    <HeroBand
      className="w-full"
      date={new Date()}
      calendar="persian"
      typeOnce={false}
      greeting="صبح بخیر، سارا"
      cta={<CtaButton>بررسی درخواست‌ها</CtaButton>}
    />
  );
}
