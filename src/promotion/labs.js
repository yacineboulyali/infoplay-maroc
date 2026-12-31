export const esc = v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function network(last,bits,target){
  const size=2**(32-bits), start=Math.floor(last/size)*size
  return '192.168.1.'+start+'/'+bits+' → diffusion .'+(start+size-1)+' • '+(size-2)+' hôtes • '+(target>=start&&target<start+size?'direct':'via routeur')
}
export function query(sql){
  const rows=[['A',8],['B',14],['C',10]]
  const m=/^select (nom|note|\*) from notes(?: where note (>=|=|<) (\d+))?;?$/.exec(sql.trim().toLowerCase().replace(/\s+/g,' '))
  if(!m)return 'Syntaxe limitée à SELECT nom, note (une seule colonne) ou * FROM notes avec WHERE note >= 10, = 10 ou < 10. Espacer les opérateurs.'
  return rows.filter(([,n])=>!m[2]||(m[2]==='='?n===+m[3]:m[2]==='<'?n<+m[3]:n>=+m[3])).map(r=>m[1]==='*'?r.join(' • '):r[+(m[1]==='note')]).join('\n')||'Aucune ligne'
}
export function lab(root,id){
  function tool(title,inputs,fn){
    const el=document.createElement('section')
    el.innerHTML='<h3>'+title+'</h3>'+inputs+'<button>Appliquer</button><pre aria-live="polite"></pre>'
    root.append(el)
    const run=()=>{
      const fields=[...el.querySelectorAll('input,textarea,select')]
      if(fields.every(f=>f.reportValidity()))el.querySelector('pre').textContent=fn(...fields.map(f=>f.type==='number'?f.valueAsNumber:f.value))
    }
    el.querySelector('button').onclick=run
    run()
  }
  const number=(name,v,min,max)=>'<label>'+name+' <input type="number" required min="'+min+'" max="'+max+'" value="'+v+'"></label>'
  if(id==='algo'){
    tool('Pile ou file • arrivée A, B, C, D',number('Retraits',1,0,4),n=>{
      const items=['A','B','C','D']
      return 'Pile → '+items.slice(0,4-n).join(' ')+' | sortis '+items.slice(4-n).reverse().join(' ')+'\nFile → '+items.slice(n).join(' ')+' | sortis '+items.slice(0,n).join(' ')
    })
    tool('Trace • tri par insertion et recherche de 7','<label>Entiers séparés par des espaces<input required maxlength="65" pattern="[0-9 ]+" value="7 3 5 2"></label>',s=>{
      const a=s.trim().split(/ +/).map(Number), log=['i   clé   tableau']
      if(!s.trim()||a.some(n=>n>999))return 'Utiliser des nombres de 0 à 999.'
      for(let i=1;i<a.length;i++){
        const x=a[i]; let j=i
        while(j&&a[j-1]>x){a[j]=a[j-1];j--}
        a[j]=x; log.push(i+'   '+x+'   '+a.join(' '))
      }
      for(const [i,x] of a.entries()){log.push('i='+i+' → '+x+(x===7?' trouvé':' ≠ 7'));if(x===7)break}
      return log.join('\n')
    })
    tool('Pile des appels • factorielle',number('n',4,0,10),n=>{
      const log=[]
      function f(x){log.push('  '.repeat(n-x)+'f('+x+')');const y=x?x*f(x-1):1;log.push('  '.repeat(n-x)+'↳ '+y);return y}
      f(n);return log.join('\n')
    })
  }
  if(id==='ip')tool('Routage • 192.168.1.x (hors adresses réservées)',number('Source',70,1,254)+number('Préfixe',26,24,30)+number('Cible',130,1,254),(x,b,t)=>{
    const size=2**(32-b)
    return [x,t].some(v=>[0,size-1].includes(v%size))?'Une borne de bloc est réservée. Modifier les octets.':network(x,b,t)
  })
  if(id==='os'){
    tool('Tourniquet • A puis B prêts à t=0',number('Durée A',5,1,15)+number('Durée B',3,1,15)+number('Quantum',2,1,6),(a,b,q)=>{
      const left=[a,b],trace=['0']
      for(let i=0;left[0]+left[1];i=1-i){
        if(!left[i])continue
        left[i]-=Math.min(q,left[i])
        trace.push((i?'B':'A')+' → '+(a+b-left[0]-left[1]))
      }
      return trace.join(' │ ')
    })
    tool('Mémoire • pages de 4 Kio',number('Adresse',9000,0,65535)+number('Cadre',7,0,15),(a,c)=>'Page '+Math.floor(a/4096)+' → cadre '+c+' + déplacement '+a%4096+' → octet '+(4096*c+a%4096))
    tool('Terminal fictif • ls, dir, pwd, cd, cat notes, type notes','<label>Commande<input value="ls"></label>',s=>new Map([['ls','notes'],['dir','notes'],['pwd','/classe'],['cd','C:\\classe'],['cat notes','8 14 10'],['type notes','8 14 10']]).get(s.trim())||'Commande non prise en charge')
  }
  if(id==='sql'){
    tool('SQL local • notes(nom, note) = (A,8), (B,14), (C,10)','<label>SELECT sur une colonne ou * avec filtre facultatif<textarea dir="ltr">SELECT nom FROM notes WHERE note >= 10</textarea></label>',query)
    tool('Modèle • relation A vers B','<label>A<input required value="Classe"></label><label>B<input required value="Eleve"></label><label>Cardinalité<select><option>1:N</option><option>N:N</option></select></label>',(a,b,c)=>'MCD   '+a+' — '+c+' — '+b+'\nMLD   '+a+'(id), '+b+'(id'+(c==='1:N'?', '+a+'_id)': '), Liaison('+a+'_id, '+b+'_id)')+'\nUML   ['+a+'] '+(c==='1:N'?'1':'*')+' ── * ['+b+']')
  }
  if(id==='web'){
    const box=document.createElement('iframe')
    box.title='Aperçu isolé';box.setAttribute('sandbox','')
    tool('HTML et CSS • sans scripts ni ressources externes','<label>Source<textarea dir="ltr"><style>h2{color:teal}</style><h2>Bulletin</h2></textarea></label>',s=>{
      if(/<(?!\/?(?:h[1-6]|p|div|span|strong|em|style|section|br|ul|li|button|input|label)\b)/i.test(s)){box.srcdoc='';return 'Utiliser les balises de texte, style, label, input ou button.'}
      box.srcdoc='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">'+s
      return 'Aperçu'
    });root.append(box)
  }
  if(id==='c')tool('Compléter • modèle de boucle C, sans compilation','<code>int t[]={4,6,2}; int s=0; for(int i=0; i &lt; …; i++) s+=t[i];</code>'+number('Borne',2,0,5),n=>n>3?'Accès hors limites à t[3]': 's = '+[0,4,10,12][n])
}

