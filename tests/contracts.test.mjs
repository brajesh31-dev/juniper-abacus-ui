import assert from 'node:assert/strict';
import test from 'node:test';
import {allocate} from '../piece-ledger/piece-ledger.js';
import {quote} from '../tier-quote/tier-quote.js';
import {restock} from '../restock-span/restock-span.js';
test('integer transfers conserve 12 and preserve floors',()=>{
 for(let a=2;a<=9;a++)for(let b=1;b<=8;b++){
  const c=12-a-b;if(c<2)continue;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let q=1;q<=12;q++){
   const v=allocate([a,b,c],i,j,q),floors=[2,1,2];
   if(i===j||[a,b,c][i]-q<floors[i])assert.equal(v,null);
   else {assert.equal(v.reduce((x,y)=>x+y),12);assert(v.every((x,k)=>x>=floors[k]));}
  }
 }
 assert.throws(()=>allocate([2,1,2],0,1,1),RangeError);
});
test('tier uses marginal cents not all-units discount',()=>{
 assert.deepEqual(quote(42,30,750,625),{first:30,extra:12,totalCents:30000});
 assert.equal(quote(31,30,750,625).totalCents,23125);
 assert.throws(()=>quote(1.5,3,5,5),RangeError);
});
test('date-only leap and weekday boundary and input validation',()=>{
 assert.deepEqual(restock('2024-02-28',1,2,false),{earliest:'2024-02-29',latest:'2024-03-01'});
 assert.deepEqual(restock('2026-12-18',0,2,true),{earliest:'2026-12-18',latest:'2026-12-22'});
 assert.throws(()=>restock('2026-02-30',0,1,true),RangeError);
 assert.throws(()=>restock('2026-01-30',2,1,false),RangeError);
});
