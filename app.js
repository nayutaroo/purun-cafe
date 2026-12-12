const $=id=>document.getElementById(id)
const colors=['#ffb49d','#a3ddff','#ffe078'],letters='ABC'
let names,scores,piles,picks,round,humans
function pudding(i){
return `<svg viewBox="0 0 200 180" aria-hidden="true">
<g stroke="#55271d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="100" cy="139" rx="95" ry="36" fill="#c6dee1"/>
<ellipse cx="100" cy="133" rx="95" ry="36" fill="#fffef3"/>
<ellipse cx="100" cy="134" rx="78" ry="25" fill="#f7cb89" stroke="#c98b50" stroke-width="2"/>
<path d="M49 59L33 128C26 164 174 164 167 128L151 59Z" fill="#ffcd52"/>
<path d="M44 125Q91 153 159 123L160 132Q102 164 41 132" fill="#efa038" stroke="none"/>
<path d="M49 58C50 27 149 27 151 58L155 80Q150 91 140 81Q130 75 126 88Q118 102 111 84Q108 77 92 81Q63 82 46 71Z" fill="#ad4924"/>
<path d="M62 53Q75 42 112 45M57 86L52 107" stroke="#fff4ae" stroke-width="7"/>
<path d="M80 53Q65 42 84 35Q80 29 98 21Q109 38 119 36Q139 58 80 53Z" fill="#fff8dc"/>
<path d="M110 25Q111 9 128 4" fill="none"/>
<circle cx="109" cy="28" r="14" fill="#ed433b"/><circle cx="104" cy="23" r="4" fill="white" stroke="none"/>
<path d="M65 117h10M125 117h10" stroke="#f78d55" stroke-width="7"/>
<path d="${['M74 104v4M126 104v4','M68 107q6-9 12 0M120 107q6-9 12 0','M68 104l11 4-11 4M126 104v4'][i]} M91 114q9 12 18 0" fill="none"/>
</g></svg>`
}
function message(title,note,label,fn){
 $('title').textContent=title
 $('note').textContent=note
 $('next').hidden=!label
 $('next').textContent=label||''
 $('next').onclick=fn||null
}
function draw(show=false,enabled=false){
 $('round').textContent=round===6?'ラストオーダー  6 / 6':'第 '+round+' 回  /  全 6 回'
 $('scores').innerHTML=names.map((n,i)=>`<div class="player" style="--c:${colors[i]}">${i+1} · ${n}<br><strong>${scores[i]}</strong> 個</div>`).join('')
 $('plates').innerHTML=piles.map((n,i)=>`<button class="dish" ${enabled?'':'disabled'}><div class="chips">${show?picks.map((p,j)=>p===i?`<b style="--c:${colors[j]}">${j+1}</b>`:'').join(''):''}</div>${pudding(i)}<span class="label">${letters[i]}　<strong>${n}</strong> 個</span></button>`).join('')
 if(enabled)Array.from($('plates').children).forEach((el,i)=>el.onclick=()=>choose(i))
}
function start(){
 humans=Number($('mode').value)
 names=['あなた','ソーダ','レモン'].map((n,i)=>i<humans?(humans===1?n:'お客さま'+(i+1)):n+' CPU')
 scores=[0,0,0];round=0
 begin(scores)
}
function begin(carry){
 round++;piles=refill(carry);picks=[]
 promptPick()
}
function promptPick(){
 draw(false,true)
 message(names[picks.length]+'はどのお皿にする？',round===6?'最後のチャンス！ かぶった分は閉店で回収。':'ひとり占めで全部ゲット！ かぶると別のお皿へジャンプ。')
}
function choose(i){
 picks.push(i)
 if(picks.length<humans){
 draw()
 message(names[picks.length]+'に渡してね','選んだお皿はまだ秘密！','受け取った',promptPick)
 return
 }
 while(picks.length<3)picks.push(Math.floor(Math.random()*3))
 const {gains,carry,clash,to}=serve(piles,picks)
 scores=scores.map((s,j)=>s+gains[j])
 draw(true)
 const last=round===6
 const headline=clash<0?'みんなひとり占め！':last?'かぶった！ '+letters[clash]+' は回収':letters[clash]+' の'+piles[clash]+'個が '+letters[to]+' へジャンプ！'
 const details=gains.map((n,j)=>names[j]+' ＋'+n).join('　')
 const dishes=$('plates').children
 if(clash>=0&&!last){
 const el=dishes[clash]
 el.style.setProperty('--dx',dishes[to].offsetLeft-el.offsetLeft+'px')
 el.classList.add('jump')
 }
 gains.forEach((n,j)=>{if(n)dishes[picks[j]].classList.add('win')})
 message(headline,details,last?'結果を見る':'次のお皿へ',last?finish:()=>begin(carry))
}
function finish(){
 const best=Math.max(...scores)
 const winners=names.filter((_,i)=>scores[i]===best)
 message(best===0?'全員0個で引き分け！':winners.join('・')+'の優勝！',best+'個で閉店です。ご来店ありがとうございました！','もう一度遊ぶ',start)
}
$('mode').onchange=start
$('help').onclick=()=>$('rules').showModal()
start()
