import { Avatar } from "diakokit";

const PHOTO = "https://i.pravatar.cc/160?img=47";

export default function PhotoAndStatus() {
  return (
    <>
      {/* Initials show while the photo loads, or if it fails. */}
      <Avatar name="Mina Karimi" src={PHOTO} status="online" />
      <Avatar name="Mina Karimi" src={PHOTO} size="lg" status="away" />
      <Avatar name="Reza Tehrani" size="lg" status="offline" />
      <Avatar name="Broken image" src="/missing.jpg" size="lg" />
    </>
  );
}
