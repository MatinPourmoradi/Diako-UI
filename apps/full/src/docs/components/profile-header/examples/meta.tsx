import { Badge, Button, ProfileHeader } from "diakokit";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Meta() {
  return (
    <ProfileHeader
      name="Leila Rahimi"
      avatarTone="success"
      status={<Badge tone="success">Active</Badge>}
      meta={[
        { icon: <MapPin />, label: "Tehran" },
        { icon: <Mail />, label: "leila@northwind.io", ltr: true },
        { icon: <Phone />, label: "+98 912 000 0000", ltr: true },
      ]}
      actions={
        <>
          <Button variant="secondary">Message</Button>
          <Button>Edit</Button>
        </>
      }
    />
  );
}
