# Changesets

Every change that users of the `diakokit` package will notice needs a changeset. Run `npx changeset`, pick
the bump (patch: a fix; minor: a new component or prop, or a breaking change while we are on 0.x), and
write one line for the changelog. Commit the generated file with your change.

On `main`, the Release workflow opens a "Version packages" pull request that bumps the version and writes
`CHANGELOG.md`; merging it publishes to npm.
