# API

Piece Ledger value: three counts in Reporting, Production, Reserve order. Total must be 12 and minimums are 2/1/2. Tier Quote setter: [units, first-tier capacity, first price in cents, extra price in cents]. Restock Span setter: [ISO date, earliest days, latest days, weekdays only]. Weekdays exclude weekends only; zero preserves the original order date. Invalid assignments throw. User edits emit bubbling composed juniper-change (detail: fresh value). Setters are silent.
