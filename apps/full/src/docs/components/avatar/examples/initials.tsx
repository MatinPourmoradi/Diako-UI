import { Avatar } from "diakokit";

export default function Initials() {
  return (
    <>
      <Avatar size="xs" name="Sara Ahmadi" />
      <Avatar size="sm" name="Sara Ahmadi" />
      <Avatar name="Sara Ahmadi" />
      <Avatar size="lg" name="Sara Ahmadi" />
      {/* Persian initials stay separate letters (joined with a zero-width non-joiner). */}
      <Avatar size="lg" name="سارا احمدی" />
      <Avatar size="lg" name="Admin bot" tone="neutral" />
    </>
  );
}
