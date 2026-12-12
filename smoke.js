const fs=require('node:fs')
fs.writeFileSync('smoke.html',fs.readFileSync('ぷるん喫茶.html','utf8').replace('</html>',`<script>
for(let n=1;n<=3;n++){
 $('mode').value=n;start()
 $('help').click();$('rules').close()
 for(let r=1;r<=6;r++){
 for(let j=0;j<n;j++){
 document.querySelectorAll('.dish:enabled')[(j+r)%3].click()
 if(j<n-1)$('next').click()
 }
 if(round!==r||picks.length!==3)throw Error()
 $('next').click()
 }
 if($('next').textContent!=='もう一度遊ぶ')throw Error()
 $('next').click()
 if(round!==1)throw Error()
}
document.title='PASS'
</script></html>`))
