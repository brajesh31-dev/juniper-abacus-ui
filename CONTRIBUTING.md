# Contributing

Keep components standalone and one file per commit. Exercise real gallery and isolated routes with keyboard, mobile and reduced motion.

## Reproduce failures and review changes

Choose the smallest standalone route where the issue occurs. Run the original gallery and the editorial work-order fixture too if the change affects events or rendering. Share fictional inputs, including quantities, units, civil dates and flags. Do not publish a real production calendar, item prices, credentials or employee allocations.

- Piece Ledger: test keyboard and both accepted and canceled drag, then check all row totals and minimums. Verify reduced motion doesn't change accepted allocation.
- Tier Quote: check the cap, one unit above it, zero quantity, and invalid values. Do not implement a tier transition by applying one price to every piece or use floats for integer cents.
- Restock Span: check zero, a weekend boundary and an invalid option. Use the date strings passed to the public API instead of parsing the locale's displayed label.
- Host work order: change one tool, verify the other values stay stable, and check that restoring a preset does not emit synthetic user events.

Keep one meaningful file per commit, preserve original notices and include any new test evidence. Follow [Verification](docs/VERIFICATION.md) for local testing and [Security](SECURITY.md) for private reports. Do not run a publishing workflow merely to exercise packages.
