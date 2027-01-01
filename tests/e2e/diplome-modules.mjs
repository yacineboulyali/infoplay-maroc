import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { seriesOf } from '../../src/examen/data/diplome-series.js'
import { SITUATIONS_TRAINING } from '../../src/examen/data/situations-info.js'
const browser=await chromium.launch()
const url=new URL('../../dist/index.html#/examen/',import.meta.url).href
try {
 for(const [width,part] of [[390,'A2'],[1366,'M2']]){
  const p=await browser.newPage({viewport:{width,height:900},offline:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
  p.setDefaultTimeout(6500)
  await p.addLocatorHandler(p.locator('.fs-suggest'),()=>p.locator('.fs-suggest .ghost,.fs-x').first().click())
  await p.addInitScript(()=>sessionStorage.setItem('infoplay.examen.access','ok'))
  await p.goto(url+'situations')
  await p.locator('.ex-sit-card').first().waitFor()
  assert.equal(await p.locator('.ex-sit-card').count(),SITUATIONS_TRAINING.length)
  assert.equal(await p.locator('[href*="sit-q792-"]').count(),0)
  for(const id of ['M1','M2','M3','M4','D1','D2','D3','D4','A1','A2']){
   await p.goto(url+'p/'+id)
   const links=p.locator('.ex-path .ex-lnode[href*="/p/'+id+'/n/sit-q792-"]')
   await links.first().waitFor()
   assert.equal(await links.count(),seriesOf(id).length)
  }
  const s=seriesOf(part)[0]
  const link=p.locator('a[href$="/n/'+s.id+'"]')
  await p.goto(url+'p/'+part)
  await link.evaluate(a=>a.scrollIntoView({block:'center'}))


  assert.equal(await link.evaluate(a => getComputedStyle(a.closest('ol')).opacity),'1')
  await link.click()
  const heading=p.locator('.ex-qcard .ex-q')
  for(const [i,q] of s.questions.entries()){
   await heading.waitFor()
   if(!q.q.includes('____'))assert.ok((await heading.innerText()).includes(q.q.slice(0,20)),q.q)
   const options=p.locator('.ex-qcard .ex-opt')
   const choices=await options.allTextContents()
   const k=choices.findIndex(x=>x.replace(/\?AR$/, "").endsWith(q.o[q.a]))
   assert.ok(k>=0,JSON.stringify(choices))
   await options.nth(k).click()
   await p.locator('.ex-player .ex-foot .ex-primary').click()
   await p.locator('[data-act="next"]').click()
   if(i===0){
    await p.reload()
    await heading.waitFor()
    assert.ok((await p.locator('.ex-qmeta').innerText()).includes('2/'))
   }
  }
  await p.locator('.ex-end').waitFor()
  assert.match(await p.locator('.ex-end').innerText(),/20\/20/)
  await p.locator('.ex-end a[href$="/p/'+part+'"]').click()
  await link.waitFor()
  assert.match(await link.innerText(),/20\/20/)
  await p.goto(url+'situations/'+s.id)
  await heading.waitFor()
  assert.deepEqual(errors,[])
  console.log(width,part,'OK')
  await p.close()
 }
}finally{await browser.close()}
