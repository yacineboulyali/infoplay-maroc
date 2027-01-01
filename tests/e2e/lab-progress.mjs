import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch()
try{for(const width of [390,1366]){
const p=await b.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'})
p.setDefaultTimeout(12000)
await p.addLocatorHandler(p.locator('.fs-suggest'),()=>p.locator('.fs-suggest .ghost,.fs-x').first().click())
await p.addInitScript(()=>sessionStorage.setItem('infoplay.examen.access','ok'))
await p.goto(new URL('../../dist/index.html#/examen',import.meta.url).href)
p.on('pageerror', e=>{throw e})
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
const {exercises}=await import('../../src/examen/labs/exercises.js')
const picker=lab.locator('select')
const editor=lab.locator('textarea')
await picker.selectOption({index:1})
const wrong=exercises[key][0].sql?'SELECT 999;':'?'
const submit=async code=>{
await editor.fill(code)
await lab.locator(':scope > .lab-tools button').first().click()
await lab.locator('.lab-grade').waitFor()
return lab.locator('.lab-grade').innerText()
}
await editor.fill('brouillon '+key)
await p.reload()
assert.equal(await editor.inputValue(),'brouillon '+key)
assert.ok(await editor.isVisible())
assert.match(await submit(wrong),/À revoir/)
await picker.selectOption({index:2})
await editor.fill('suite')
await p.reload()
assert.equal(await editor.inputValue(),'suite')
await lab.locator('.lab-review > summary').click()
await lab.locator('.lab-review > details > summary').first().click()
assert.equal(await lab.locator('.lab-review pre').first().innerText(),wrong)
await lab.getByText('Reprendre le brouillon').click()
assert.equal(await editor.inputValue(),wrong)
assert.match(await submit(exercises[key][0].solution),/10 points/)
await p.reload()
await lab.locator('.lab-score').waitFor()
assert.match(await lab.locator('.lab-score').innerText(),/10 pts · 1 erreur/)
if(key==='algo')assert.match(await submit(exercises[key][0].solution),/déjà obtenus/)
await picker.selectOption({index:2})
assert.equal(await editor.inputValue(),'suite')
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),key)
console.log(width,key,++count)
await p.goto(new URL('../../dist/index.html#/examen/p/'+id,import.meta.url).href)
await link.waitFor()
assert.match(await link.innerText(),/10 pts/)
}
}
}} finally {await b.close()}