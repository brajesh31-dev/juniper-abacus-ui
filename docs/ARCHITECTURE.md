# Juniper Abacus architecture

The gallery imports three independent custom elements. A leaf owns its cedar or painted surface, native control and private shadow DOM. The umbrella only registers or re-exports those parts. The three calculations are pure functions and can be tested without a browser.

~~~mermaid
flowchart LR
  Input["Pointer or native keyboard/edit"] --> Draft["Instrument-local preview"]
  Draft -->|Valid commit| Accepted["Accepted allocation, quote or dates"]
  Draft -->|Cancel or invalid| Keep["Retain accepted value"]
  Accepted --> Text["Update text and engraved surface"]
  Accepted --> Event["Emit juniper-change"]
  Event --> Host["Optional work-order summary"]
  Restore["Host assigns a silent preset"] --> Text
~~~

## Physical and numerical state

The Piece Ledger uses layering and shadows to show a bead's lift, flight and arrival. The visuals follow an ephemeral draft; the accepted row counts change only if a real transfer meets the minimums. Tier Quote validates the integer fields and computes marginal prices rather than applying the last tier to every unit. Restock Span reads a civil date in UTC and advances by a bounded number of calendar days or weekdays. The pure functions cannot move orders or spend money.

The [work-order example](../examples/work-order/index.html) listens on each instrument, then reads its public result. Values copied out of controls are not mutation handles. A silent assignment restores the sample without pretending three user actions happened. Host state and planned output are independent of the original bead motion. For model and edge cases see [Ledger math](LEDGER-MATH.md), [Interaction](INTERACTION.md) and [Verification](VERIFICATION.md).
