import { Breadcrumb } from "diakokit";
import { FolderOpen, Home } from "lucide-react";

export default function Icons() {
  return (
    <Breadcrumb
      items={[
        { label: "Home", href: "#", icon: <Home /> },
        { label: "Projects", href: "#", icon: <FolderOpen /> },
        { label: "Website redesign" },
      ]}
    />
  );
}
