const fs=require('node:fs')
const elements={}
function element(){return {classList:{add(){}},style:{setProperty(){}},showModal(){},close(){},click(){this.onclick()},set innerHTML(v){this.children=Array.from(v.matchAll(/class="dish"/g),element)}}}
const document={getElementById(id){return elements[id]??=element()},querySelectorAll(){return elements.plates.children}}
document.getElementById('mode').value=1
const scripts=Array.from(fs.readFileSync('smoke.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1])
eval(scripts.join('\n'))
require('node:assert').equal(document.title,'PASS')
