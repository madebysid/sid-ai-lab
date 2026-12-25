const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {simulate,lookup}=require('./engine');
const sample={kind:'Subscription',price:200,cost:90,fixed:12000,units:150,budget:100000,idea:'Perfume'};
const html=readFileSync('index.html','utf8');
assert.match(html,/name="scenario"><option value="base">/);
assert.equal(simulate(sample).target,110);
assert.equal(simulate(sample).profit,450000);
assert.equal(simulate(sample,'demand').profit,-45000);
assert.equal(simulate(sample,'cost').profit,180000);
assert.equal(simulate(sample,'price').profit,0);
assert.equal(simulate({...sample,cost:200}).target,null);
assert.match(lookup('What did Sid build at Amazon?'),/250M/);
assert.match(lookup('education'),/Bentley/);
assert.match(lookup('favourite colour'),/couldn’t/);
let draws=0;
global.document={querySelector:()=>({getContext:()=>({
 createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
 fillRect(){if(++draws>100000)throw Error('Excessive draw calls')}
})})};
require('./skyline');
assert.ok(draws>1000);
console.log('Boardroom, résumé retrieval and skyline tests passed');
