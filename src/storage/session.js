const DEADLINE = 'infoplay.school.expires';
export const TWO_HOURS = 2 * 60 * 60 * 1000;

// Une séance commune au poste, y compris en mode immersif.
export function schoolSession(adapter, store, host = window, now = Date.now) {
  let timer;
  let deadline = Number(adapter.get(DEADLINE));
  function refresh() {
    deadline = Number(adapter.get(DEADLINE));
    if (/^#\/?(examen|python)(?:[/?]|$)/.test(host.location.hash)) {
      store.refresh();
    } else {
      host.location.reload();
    }
  }
  function check(enter = false) {
    host.clearTimeout(timer);
    const time = now();
    const saved = Number(adapter.get(DEADLINE));
    if (deadline && saved !== deadline) {
      refresh();
      return;
    }
    deadline = saved;
    if (deadline && deadline <= time) {
      store.clearSchoolProgress();
      adapter.del('infoplay.times.v1');
      adapter.del('infoplay.pro.v1');
      for (const key of adapter.keys?.() || []) {
        if (key.startsWith('ip-egtsi106-')) adapter.del(key);
      }
      adapter.del(DEADLINE);
      refresh();
      return;
    }
    if (!deadline && enter) {
      deadline = time + TWO_HOURS;
      adapter.set(DEADLINE, String(deadline));
    }
    if (deadline) timer = host.setTimeout(() => check(), deadline - time);
  }
  host.addEventListener('storage', e => {
    if (e.key === DEADLINE) check();
  });
  for (const event of ['pageshow', 'focus', 'visibilitychange']) {
    host.addEventListener(event, () => check());
  }
  check();
  return () => check(true);
}
