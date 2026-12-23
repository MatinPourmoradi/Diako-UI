/** "PageHeader" → "Page Header"; runs of capitals stay together ("OTPInput" → "OTP Input"). */
export const spacedName = (name: string) =>
  name
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/^Cta\b/, "CTA");
