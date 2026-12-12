const fs=require('node:fs')
const html=fs.readFileSync('index.html','utf8').replace(/<script src="(\w+.js)"><\/script>/g,(_,file)=>'<script>'+fs.readFileSync(file,'utf8')+'</script>')
fs.writeFileSync('ぷるん喫茶.html',html)
