function serve(piles, picks, random=Math.random){
  const count=piles.map((_,i)=>picks.filter(p=>p===i).length)
  const empty=count.flatMap((n,i)=>n?[]:[i])
  const clash=count.findIndex(n=>n>1)
  const to=clash<0?-1:empty[Math.floor(random()*empty.length)]
  const gains=picks.map(p=>count[p]===1?piles[p]:0)
  const carry=piles.map((n,i)=>count[i]?0:n)
  if(to>=0)carry[to]+=piles[clash]
  return {gains,carry,clash,to}
}
function refill(carry,random=Math.random){
  return carry.map(n=>n+1+Math.floor(random()*3))
}
if(typeof module!=='undefined')module.exports={serve,refill}
