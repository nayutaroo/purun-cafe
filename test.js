const {serve,refill}=require('./game')
const assert=require('node:assert/strict')
const sum=a=>a.reduce((x,y)=>x+y,0)
for(let i=0;i<27;i++){
 const picks=[i%3,Math.floor(i/3)%3,Math.floor(i/9)]
 for(const r of [0,.999]){
 const {gains,carry,to,clash}=serve([2,4,6],picks,()=>r)
 assert.equal(sum(gains)+sum(carry),12)
 picks.forEach((p,j)=>assert.equal(gains[j],picks.filter(x=>x===p).length===1?2*p+2:0))
 if(clash>=0)assert(!picks.includes(to))
 assert.equal(sum(refill(carry,()=>r)),sum(carry)+(r?9:3))
 }}
assert.deepEqual(serve([2,4,6],[1,1,0]).carry,[0,0,10])
