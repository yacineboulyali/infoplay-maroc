import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch()
try{for(const width of [390,1366]){
const p=await b.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'})
p.setDefaultTimeout(18000)
await p.addLocatorHandler(p.locator('.fs-suggest'),()=>p.locator('.fs-suggest .ghost,.fs-x').first().click())
await p.addInitScript(()=>sessionStorage.setItem('infoplay.examen.access','ok'))
await p.goto(new URL('../../dist/index.html#/examen',import.meta.url).href)
p.on('pageerror', e=>{throw e})
const {units}=await import('../../src/examen/data/specialite.js')
const {predictions}=await import('../../src/examen/data/specialite-pred.js')
let count=0
for(const [id, arr] of Object.entries(units)){
await p.goto(new URL('../../dist/index.html#/examen/p/'+id,import.meta.url).href)
for(const [key,title,,,qs] of arr){
const link=p.locator('.ex-unit-link[href$="/'+key+'"]')
await link.waitFor()
await link.click()
await p.locator('.ex-sim-cover img').waitFor()
assert.ok(await p.locator('.ex-sim-cover img').evaluate(async e=>{await e.decode();return e.naturalWidth}))

await p.locator('.ex-sim-dot').last().click()
for(const q of [...qs,...predictions[key]]){
await p.locator('.ex-check').getByText(q.q,{exact:false}).first().waitFor()
assert.ok(await p.locator('.ex-keys').count()&&await p.locator('.ex-example').count())
if(q.feedback){
const j=width===390?(q.a+1)%3:q.a
const opts=p.locator('.ex-choice > span:nth-child(2)')
const pos=await opts.evaluateAll((nodes,value)=>nodes.findIndex(n=>n.firstChild.textContent.trim()===value),q.o[j])
assert.ok(pos>=0,q.q)
await opts.nth(pos).click()
if(j!==q.a)assert.ok((await p.locator('.ex-why').innerText()).includes(q.feedback[j]))
const d=p.locator('.ex-why details')
assert.equal(await d.count(),j!==q.a?1:2)
await d.first().locator('summary').click()
await d.first().locator('p').waitFor()
}else await p.locator('.ex-choice').first().click()
assert.ok((await p.locator('.ex-why').innerText()).includes(q.why))
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),key)
await p.locator('.ex-foot button').click()
count++
}
await link.waitFor()
console.log(width,key,count)
}
}
}} finally {await b.close()}