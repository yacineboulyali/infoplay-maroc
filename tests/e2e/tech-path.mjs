import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch()
try{for(const width of [390,1366]){
const p=await b.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'})
p.setDefaultTimeout(15000)
await p.addLocatorHandler(p.locator('.fs-suggest'),()=>p.locator('.fs-suggest .ghost,.fs-x').first().click())
await p.addInitScript(()=>sessionStorage.setItem('infoplay.examen.access','ok'))
await p.goto(new URL('../../dist/index.html#/examen',import.meta.url).href)
p.on('pageerror', e=>console.log(e.message))
const go=async path=>p.goto(new URL('../../dist/index.html#/examen/p/'+path,import.meta.url).href)
const {techBank}=await import('../../src/examen/data/tech-series.js')
const {partById}=await import('../../src/examen/data/parts.js')
const {technicalCards}=await import('../../src/examen/data/tech-lessons.js')
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
for(const id of ['D1','M1','M2','M3','M4']){
await go(id)
await p.locator('.ex-path').first().waitFor()
console.log(width,id,await p.locator('.ex-side .ex-lesson-tile').allInnerTexts().then(l=>l.slice(0,2)),await p.locator('.ex-lnode[href*="tech-"]').count())
if(id==='D1')continue
const flash=p.locator('.ex-lnode[href*="tech-"]').first()
const annual=p.locator('.ex-lnode[href*="concours"]').first()
const yearLink=await annual.getAttribute('href')
await flash.click()
await p.locator('.ex-opt').first().waitFor()
const term=p.url()
const q=techBank.find(q=>q.topic===term.split('-').at(-1))
await p.locator('.ex-hint-row .ex-hint-btn').click()
await p.locator('.ex-hstep').first().waitFor()
await p.locator('.ex-sheet .ex-btn.ex-primary').last().click()
const opts=p.locator('.ex-opt > span:nth-child(2)')
const best=await opts.evaluateAll((els,v)=>els.findIndex(e=>e.firstChild.textContent.trim()===v),q.options[q.answer])
assert.ok(best>=0)
await opts.nth((best+1)%3).click()
await p.locator('.ex-foot .ex-primary').click()
await p.locator('[data-act="retry"]').last().click()
await opts.nth(best).click()
await p.locator('.ex-foot .ex-primary').click()
await p.locator('[data-act="next"]').last().waitFor()
await go(id+'/notes')
await p.locator('.ex-nt-flash').first().waitFor()
await go(id+'/lecon')
const total=partById(id).lesson.length+technicalCards(id).length
for(let i=0;i<total;i++){
await p.locator('.ex-lcard .ex-choice').first().evaluate(e=>e.click())
if(i>=partById(id).lesson.length){
assert.ok(await p.locator('.ex-keys').count())
assert.ok(await p.locator('.ex-example').count())
await p.locator('.ex-sim-dot').last().evaluate(e=>e.click())
}
await p.locator('.ex-foot button').evaluate(e=>e.click())
}
await p.locator('.ex-end').waitFor()
await go(yearLink.split('/p/')[1])
await p.locator('.ex-opt').first().waitFor()
console.log('annual',yearLink,await p.locator('.ex-exam-chip').first().innerText())
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2))
}
assert.deepEqual(errors,[])
}} finally {await b.close()}