import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const browser=await chromium.launch()
try{
for(const width of [390,1366]){
 const p=await browser.newPage({viewport:{width,height:940}})
 p.setDefaultTimeout(3500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const base=new URL('../../dist/index.html',import.meta.url).href
 const visit=async path=>{await p.goto(base+'#/'+path);await p.waitForTimeout(300)}
 await visit('promotion')
 const main=p.locator('.promo')
 const click=cmd=>main.locator('[data-action="'+cmd+'"]').click()
 await p.screenshot({path:'docs/'+width+'.png',fullPage:true})
 console.log(width,(await p.locator('body').innerText()).slice(0,125),errors)
 await main.waitFor()
 const check=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await check()
 await p.addInitScript({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')})
 await p.reload(); console.log('axe',await p.evaluate(async()=> (await axe.run('.promo')).violations.map(v=>[v.id,v.nodes[0].target])))
 assert.deepEqual(await p.evaluate(async()=> (await axe.run('.promo')).violations.map(v=>v.id)),[])
 await visit('promotion/cours/algo')
 await click('step')
 assert.equal(await main.locator('.pr-stage code:visible').count(),2)
 await click('step')
 assert.equal(await main.locator('.pr-stage code:visible').count(),3)
 await visit('promotion/cours/os')
 assert.match(await main.locator('pre').first().innerText(),/A → 8/)
 await visit('promotion/cours/web')
 await p.frameLocator('.promo iframe').getByText('Bulletin').waitFor()
 await visit('promotion/exercices/objet')
 await click('check')
 await main.locator('.criterion').first().check()
 await click('rate')
 await main.locator('#minutes').waitFor()
 await visit('promotion/diagnostic')
 await click('check')
 await click('diag')
 await main.getByText(/2\/15/).waitFor()
 await visit('promotion/cours/group')
 assert.equal(await main.locator('section').first().getAttribute('dir'),'rtl')
 await check()
 await visit('promotion/cours/sql')
 assert.equal(await main.locator('pre').first().textContent(),'B\nC')
 await check()
 await visit('promotion/examens')
 await click('start-edu')
 await main.locator('textarea').fill('تجربة')
 await click('flag')
 await p.reload()
 assert.equal(await main.locator('textarea').inputValue(),'تجربة')
 assert.equal(await main.locator('.criterion').count(),0)
 p.once('dialog',d=>d.accept())
 await click('submit')
 for(let i=0;i<6;i++){
   await main.locator('.criterion').first().check()
   await click('mark')
 }
 await main.getByText(/10\/20/).first().waitFor()
 await visit('promotion/examens')
 await click('start-info')
 for(let i=0;i<9;i++){
   await click('go-'+i)
   await main.locator('textarea').fill('Réponse '+i)
 }
 p.once('dialog',d=>d.accept())
 await click('submit')
 for(let i=0;i<9;i++){
   assert.equal(await main.locator('.criterion').count(),2)
   await main.locator('.criterion').first().check()
   await main.locator('.criterion').last().check()
   await click('mark')
 }
 await main.getByText(/16,67\/20/).waitFor()
 await visit('examen')
 assert.ok(await p.locator('body.ex-mode').count())
 await visit('profils')
 assert.equal(await p.getByText(/Promotion sur diplôme/).count(),1)
 assert.deepEqual(errors,[])
 await p.close()
}
}finally{await browser.close()}



