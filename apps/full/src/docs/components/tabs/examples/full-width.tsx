import { Tab, TabList, TabPanel, Tabs } from "diakokit";

export default function FullWidth() {
  return (
    <Tabs variant="solid" fullWidth defaultValue="login" className="w-full max-w-sm">
      <TabList aria-label="Account">
        <Tab value="login">Log in</Tab>
        <Tab value="signup">Sign up</Tab>
      </TabList>
      <TabPanel value="login" className="text-body text-secondary">
        Welcome back. Enter your email to continue.
      </TabPanel>
      <TabPanel value="signup" className="text-body text-secondary">
        Create an account in under a minute.
      </TabPanel>
    </Tabs>
  );
}
