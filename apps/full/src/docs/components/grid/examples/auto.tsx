import { Card, Grid } from "diakokit";

const TEAMS = ["Design", "Engineering", "Support", "Sales", "Finance"];

export default function Auto() {
  return (
    <Grid columns="auto" className="w-full">
      {TEAMS.map((team) => (
        <Card key={team} title={team} description="Equal cards, at least 240px wide" />
      ))}
    </Grid>
  );
}
