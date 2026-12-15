# Integrate a planning instrument

Serve the module from a static site or import its verified package. A leaf registers one tag; the umbrella registers all three. A server-rendered host should load the module in the browser before reading properties.

~~~html
<script type="module" src="./piece-ledger/piece-ledger.js"></script>
<juniper-piece-ledger></juniper-piece-ledger>
~~~

## Record accepted inputs

Listen for `juniper-change` on the intended instance. Read the copied result to update a host summary. The Piece Ledger returns the three accepted counts; Tier Quote and Restock Span return result records and copies of their inputs. Invalid field entries and canceled drags do not replace the last accepted information. A setter can restore the record silently; redraw the host once after assignments complete.

The [editorial work order](../examples/work-order/index.html) demonstrates this behavior without connecting the three models, using network requests or accessing private shadow DOM. The quoted figures are samples in cents, and the restock range is an illustrative date window. Check local holidays and business rules separately in any real application.
