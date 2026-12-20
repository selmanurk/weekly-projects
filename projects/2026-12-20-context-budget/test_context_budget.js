const {test}=require('node:test');
const assert=require('node:assert/strict');
const {budget}=require('./context_budget');

test('subtracts inputs and output reserve',()=>{
  const r=budget([{name:'system',tokens:100},{name:'context',tokens:400}],1000,100);
  assert.equal(r.remaining,400);
  assert.equal(r.over_budget,false);
});
test('detects overflow and accepts exact fit',()=>{
  assert.equal(budget([{name:'x',tokens:901}],1000,100).over_budget,true);
  assert.equal(budget([{name:'x',tokens:900}],1000,100).over_budget,false);
});
test('rejects invalid counts',()=>{
  assert.throws(()=>budget([{name:'x',tokens:-1}],100,0));
  assert.throws(()=>budget([],100,101));
});
