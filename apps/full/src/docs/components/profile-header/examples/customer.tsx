import { Badge, Button, ProfileHeader, Tab, TabList, Tabs } from "diakokit";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export default function Customer() {
  return (
    <ProfileHeader
      className="w-full"
      name="Sara Ahmadi"
      status={<Badge tone="success">Active</Badge>}
      meta={[
        { icon: icon("M4 7h16v12H4zM9 7V5h6v2"), label: "Product designer" },
        { icon: icon("M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"), label: "Tehran" },
        { icon: icon("M4 6h16v12H4zM4 7l8 6 8-6"), label: "sara@northwind.io", ltr: true },
      ]}
      actions={
        <>
          <Button variant="secondary">Message</Button>
          <Button>Edit profile</Button>
        </>
      }
    >
      <Tabs defaultValue="overview">
        <TabList aria-label="Profile sections">
          <Tab value="overview">Overview</Tab>
          <Tab value="activity">Activity</Tab>
          <Tab value="devices">Devices</Tab>
        </TabList>
      </Tabs>
    </ProfileHeader>
  );
}
