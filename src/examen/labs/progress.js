// Les points de pratique sont indépendants des XP des leçons et des niveaux.
export function labState(st,key) {
  const labs=st.state.labs??={};
  return labs[key]??={current:0,drafts:{},results:{}};
}
export function totals(lab) {
  const rows=Object.values(lab?.results||{});
  const done=rows.filter(r=>r.done).length;
  const errors=rows.reduce((n,r)=>n+r.errors,0);
  return {done,errors,points:done*10};
}
export function recordAttempt(lab,index,code,issue) {
  if (!index) return;
  const row=lab.results[index]??={attempts:0,errors:0,history:[]};
  row.attempts++;
  row.pending=!!issue;
  if (issue) {
    row.errors++;
    row.history.unshift({code,issue:issue.slice(0,800)});
    row.history.length=Math.min(3,row.history.length);
  } else row.done=true;
}
export function unitStatus(st,key,size) {
  const lab=st?.state.labs?.[key];
  if (!lab) return '';
  const {done,points,errors}=totals(lab);
  const resume=lab.current && !lab.results[lab.current]?.done ? ' · Reprendre le '+lab.current : '';
  return done+'/'+size+' exercices · '+points+' pts · '+errors+' erreur(s)'+resume;
}