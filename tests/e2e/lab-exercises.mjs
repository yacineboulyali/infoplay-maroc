import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {exercises} from '../../src/examen/labs/exercises.js'
const b=await chromium.launch()
try{for(const width of [390,1366]){
const p=await b.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'})
p.setDefaultTimeout(12000)
await p.addLocatorHandler(p.locator('.fs-suggest'),()=>p.locator('.fs-suggest .ghost,.fs-x').first().click())
await p.addInitScript(()=>sessionStorage.setItem('infoplay.examen.access','ok'))
await p.goto(new URL('../../dist/index.html#/examen',import.meta.url).href)
p.on('pageerror', e=>{ throw e })
const {units}=await import('../../src/examen/data/specialite.js')
let count=0
for(const [id, arr] of Object.entries(units)){
await p.goto(new URL('../../dist/index.html#/examen/p/'+id,import.meta.url).href)
for(const [key] of arr){
const link=p.locator('.ex-unit-link[href$="/'+key+'"]')
await link.waitFor()
await link.click()
await p.locator('.ex-sim-cover img').waitFor()
assert.ok(await p.locator('.ex-sim-cover img').evaluate(async e=>{await e.decode();return e.naturalWidth}))
await p.locator('.ex-sim-dot').last().click()
const lab=p.locator('.ex-code-lab')
await lab.locator('summary').first().click()

for(const [i,ex] of exercises[key].entries()){
await lab.locator('select').selectOption({index:i+1})
const submit=async code=>{
await lab.locator('textarea').fill(code)
await lab.getByRole('button',{name:'Vérifier ma solution'}).click()
await lab.locator('.lab-grade').waitFor()
return lab.locator('.lab-grade').innerText()
}
if(i===0||ex.sql){
const wrong=await submit(ex.sql?(key==='model'?'UPDATE Eleve SET note=1;':'SELECT 1;'):ex.expected?'print(999)':'?')
assert.match(wrong,/À revoir/)
}
const msg=await submit(ex.solution)
assert.match(msg,/Bravo/,key+' '+i+' '+msg)
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),key)
count++
}
console.log(width,key,count)
await p.goto(new URL('../../dist/index.html#/examen/p/'+id,import.meta.url).href)
}
}
}} finally {await b.close()}
