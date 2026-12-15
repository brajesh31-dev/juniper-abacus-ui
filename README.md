# Juniper Abacus UI

[![Live gallery](https://img.shields.io/badge/GitHub%20Pages-editorial%20desk-435F47)](https://brajesh31-dev.github.io/juniper-abacus-ui/) [![Release](https://img.shields.io/github/v/release/brajesh31-dev/juniper-abacus-ui)](https://github.com/brajesh31-dev/juniper-abacus-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-8B684B)](LICENSE)

[Live gallery](https://brajesh31-dev.github.io/juniper-abacus-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/juniper-abacus-ui/releases)


The editorial desk in cedar and green ink: counters lift, glide and settle while text reports the committed allocation.

![The transfer counter lifting from its spindle](docs/visuals/bead-study.png)

## Contents

1. [Instruments](#instruments)
2. [Editorial work order](#editorial-work-order)
3. [Install from GitHub Packages](#install-from-github-packages)
4. [Documentation and limits](#documentation-and-limits)

## Instruments

| Control | Demo | Independent GitHub package |
| --- | --- | --- |
| Piece ledger | [Open](./piece-ledger/index.html) | `@brajesh31-dev/juniper-abacus-ui-piece-ledger` |
| Tier quote | [Open](./tier-quote/index.html) | `@brajesh31-dev/juniper-abacus-ui-tier-quote` |
| Restock span | [Open](./restock-span/index.html) | `@brajesh31-dev/juniper-abacus-ui-restock-span` |

Run `npm ci && npm run build` and serve `dist/` over HTTP. No runtime dependencies.

[Interaction API](docs/INTERACTION.md) · [Accessibility](ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md) · [Verification](docs/VERIFICATION.md)

Original code and art © 2026 Brajesh Kumar · MIT.

## Editorial work order

🧮 [Open the printable sample](https://brajesh31-dev.github.io/juniper-abacus-ui/examples/work-order/). Allocate twelve pieces, estimate a sample print run using marginal tiers, and choose a restock window. The note shows the last accepted values. Moving a wood counter around does not change its accepted allocation until transfer, and the dates stay independent of a quote. The original three instruments are reused without changing their materials, gestures or event contract.

See the [work-order source](examples/work-order/index.html) and [Ledger math](docs/LEDGER-MATH.md): quoted totals use integer cents, weekday-only shifts do not exclude holidays, and no action orders stock.

## Install from GitHub Packages

Configure the `@brajesh31-dev` scope for `https://npm.pkg.github.com` and authenticate before running `npm install @brajesh31-dev/juniper-abacus-ui@1.0.0`. Install one instrument by using a package name from the table. Do not commit registry credentials. Browser-only projects can use the tagged archives.

## Documentation and limits

Use [Quickstart](QUICKSTART.md), [Integration](docs/INTEGRATION.md), and the [docs index](docs/README.md) for a host example. Read [Accessibility](ACCESSIBILITY.md) and [Verification](docs/VERIFICATION.md) to test original keyboard/cancel and motion behavior. Use [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md) and [Security](SECURITY.md) for reporting. This is a demonstration, not an inventory or billing service. Pages, a GitHub release tarball and scoped GitHub packages are separate. [MIT](LICENSE) · [Notice](NOTICE).
