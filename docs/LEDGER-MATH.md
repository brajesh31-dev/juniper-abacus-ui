# Ledger math

Juniper's examples are fictional editorial planning models. Keep piece counts, currency minor units and civil dates distinct. No result orders inventory, transfers money or guarantees a delivery.

## Piece ledger

There are twelve pieces and three rows in Reporting, Production and Reserve order. The minimums are 2, 1 and 2 respectively. A legitimate transfer changes two rows and preserves the total; a drag can visually lift a piece without changing the accepted allocation. If you cancel before release, the original rows still describe your plan.

## Marginal tier quote

Apply the first-tier price to the smaller of the quantity and first-tier cap. Apply the next price to the units left over. For a sample of 30 pieces, a cap of 20, 250 cents for the first tier and 175 cents beyond it, the total is 6,750 cents, not 30 × 175 cents. Do the math in integer cents and format once for display. No taxes, minimum order fees, live prices or checkout are modeled.

## Restock span

Operate on date-only values in UTC so a local timezone or daylight-saving change doesn't move the displayed date. Day zero is the original order date. A weekday-only offset counts Monday through Friday, skipping Saturdays and Sundays; it does not know holidays. For a notional Friday order, one weekday later is Monday and two is Tuesday. Earliest cannot exceed latest.

The [work-order fixture](../examples/work-order/index.html) presents three independently accepted values. See [Interaction](INTERACTION.md) for setters, events and cancellation.
