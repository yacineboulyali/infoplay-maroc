import {QUESTIONS} from '../src/examen/engine.js'
import {PARTS} from '../src/examen/data/parts.js'
import {lessons,reference,selected,weight} from '../src/promotion/program.js'
import {mkdirSync,writeFileSync} from 'node:fs'
mkdirSync('docs',{recursive:true})
const target={D1:'plan',D2:'gestion',D3:'eval',D4:'rem',M1:'os',M2:'office',M3:'algo',M4:'ip',A1:'growth',A2:'group'}
const seen=new Set()
const rows=QUESTIONS.map(q=>{
 const norm=q.q.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 const duplicate=seen.has(norm)
 seen.add(norm)
 const dest=selected.includes(q.id)&&q.part.startsWith('M')?'plan':target[q.part]
 return [q.id,q.type,q.part,dest||'Compléments',selected.includes(q.id)?'Conserver en flash':!dest?'Déplacer vers compléments existants':duplicate?'Écarter et vérifier doublon':'Relire avant intégration',q.exam||'Banque InfoPlay',q.q]
})
writeFileSync('docs/inventaire.csv','\ufeff'+[['ID','Type','Partie','Destination indicative','Décision','Origine','Énoncé'],...rows].map(r=>r.map(s=>'"'+String(s).replace(/^[=+@-]/,"'").replaceAll('"','""')+'"').join(';')).join('\n'))
const gaps=['Arbres, fichiers et listes à approfondir','Pas de compilateur ni de manipulation de fichiers','Collections et exceptions à développer','Sessions et PHP sans serveur','SQL limité, UML séquence et cas d’utilisation à compléter','Ordonnancement et entrées-sorties à approfondir','Diagnostic, IDS/IPS et sensibilisation à compléter','Pas de suite bureautique embarquée','Pas de jeu de données à grande échelle','Alignement détaillé par niveau à valider','Ajouter des cas d’imprévus','Ajouter de vraies copies anonymisées','Mesure différée à approfondir','Troubles du développement à approfondir','Théories sociologiques à approfondir']
writeFileSync('docs/couverture.md',[
'# Couverture de travail · '+reference.date,
'Chaque ligne comporte un cours, une trace progressive, une question guidée, un exercice autonome et un item de simulation. Répartition interne des points proposée par InfoPlay.',
'| ID | Domaine | Module | Points | Lacune prioritaire |','|---|---|---|---:|---|',
...lessons.map((l,i)=>'| '+[l.id,reference.domains[l.domain][0],l.title,weight(l),gaps[i]].join(' | ')+' |'),
'','## Inventaire de la banque historique','Le CSV classe chaque identifiant par partie d’origine. La destination est une présélection thématique, sans validation individuelle des questions exclues. La détection porte sur les énoncés normalisés. Les leçons et animations historiques restent accessibles dans leur parcours.',
'| Partie | Contenu | Effectif | Cible indicative |','|---|---|---:|---|',
...PARTS.map(p=>'| '+[p.id,p.title,QUESTIONS.filter(q=>q.part===p.id).length,target[p.id]||'Compléments'].join(' | ')+' |'),
'','Le blanc historique 12/4/4 reste exclusivement dans #/examen. Les schémas, simulations, annales, situations et effets sonores du module historique ne sont pas importés dans les blancs. Les quatre questions M retenues portent sur la mise en situation didactique.',
...Object.entries(Object.groupBy(rows,r=>r[4])).map(([k,v])=>'- '+k+' — '+v.length)
].join('\n'))
