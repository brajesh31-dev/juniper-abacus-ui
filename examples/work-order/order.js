import '../../piece-ledger/piece-ledger.js';
import '../../tier-quote/tier-quote.js';
import '../../restock-span/restock-span.js';

const pieces = document.querySelector('juniper-piece-ledger');
const quote = document.querySelector('juniper-tier-quote');
const span = document.querySelector('juniper-restock-span');
const result = document.querySelector('#order');
const amount = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const initial = [pieces.value,quote.value.inputs,span.value.inputs];

function render() {
  const [reporting,production,reserve] = pieces.value;
  const totalCents = quote.value.totalCents;
  const {earliest,latest} = span.value;
  const record = `Reporting ${reporting}, production ${production}, reserve ${reserve} · Sample quote ${amount.format(totalCents/100)} · Restock ${earliest} to ${latest}`;
  if (result.value !== record) result.value = record;
}
for (const tool of [pieces,quote,span]) tool.addEventListener('juniper-change',render);
document.querySelector('#reset').addEventListener('click', () => {
  [pieces.value,quote.value,span.value] = initial;
  render();
});
document.querySelector('#print').addEventListener('click', () => window.print());
render();
