// Turns meaningful transitions and currently active risk states into alerts.
// A first successful sync also evaluates the current state, so users who connect
// after already falling below their target are not left with an empty Alerts tab.
import { measure, STATUS } from './calc.js';
import { plural, fmtPct } from './format.js';

export const CHANGE_ALERT_POINTS = 2;
const DEDUPE_MS = 24 * 3600 * 1000;

const guidance = (m, p) => (m.needed > 0 ? `Attend the next ${plural(m.needed, 'class', 'classes')} in a row to get back to ${p}%.` : '');

/** prev/next: {overall:{a,n}, subjects:[{hash,title,a,n}]} using included subjects only for overall. */
export function deriveAlerts(prev, next, target, existing = [], now = Date.now()) {
  const out = [];
  const add = (level, type, hash, title, body) => {
    const duplicate = [...existing, ...out].some(
      (e) => e.type === type && e.hash === hash && now - e.t < DEDUPE_MS
    );
    if (!duplicate) out.push({ id: `${type}:${hash}:${now}`, type, hash, level, title, body, t: now, read: false });
  };

  const no = measure(next.overall.a, next.overall.n, target);
  const po = prev ? measure(prev.overall.a, prev.overall.n, target) : null;

  if (po && po.n && no.n) {
    if (po.status !== STATUS.BELOW && no.status === STATUS.BELOW) {
      add('critical', 'below', 'all', `Attendance fell below ${target}%`, `You're at ${fmtPct(no.pct)}% (${no.a}/${no.n}). ${guidance(no, target)}`);
    } else if (po.status === STATUS.BELOW && no.status !== STATUS.BELOW) {
      add('info', 'above', 'all', `Back above your ${target}% target`, `You're at ${fmtPct(no.pct)}%. You can miss ${plural(no.missable, 'more class', 'more classes')}.`);
    } else if (po.pct - no.pct >= CHANGE_ALERT_POINTS) {
      add('important', 'drop', 'all', `Attendance dropped ${fmtPct(po.pct - no.pct)} points`, `From ${fmtPct(po.pct)}% to ${fmtPct(no.pct)}%.`);
    }
  }

  // Also surface an already-active below-target state (including the first sync).
  if (no.n && no.status === STATUS.BELOW) {
    add('critical', 'below', 'all', `Attendance is below ${target}%`, `You're currently at ${fmtPct(no.pct)}% (${no.a}/${no.n}). ${guidance(no, target)}`);
  }

  const before = new Map((prev?.subjects || []).map((s) => [s.hash, s]));
  for (const s of next.subjects) {
    const ns = measure(s.a, s.n, target);
    const p = before.get(s.hash);
    const ps = p ? measure(p.a, p.n, target) : null;

    if (ps && ps.status !== STATUS.BELOW && ns.status === STATUS.BELOW) {
      add('important', 'subject-below', s.hash, `${s.title} fell below ${target}%`, `At ${fmtPct(ns.pct)}% (${ns.a}/${ns.n}). ${guidance(ns, target)}`);
    } else if (ps && ![STATUS.RISK, STATUS.BELOW].includes(ps.status) && ns.status === STATUS.RISK) {
      add('important', 'subject-risk', s.hash, `${s.title} is at risk`, ns.missable === 0 ? `Missing the next class would put you below ${target}%.` : `You can miss only ${plural(ns.missable, 'more class', 'more classes')} and stay at ${target}%.`);
    }

    // Catch subjects that were already in trouble when monitoring began.
    if (ns.status === STATUS.BELOW) {
      add('important', 'subject-below', s.hash, `${s.title} is below ${target}%`, `At ${fmtPct(ns.pct)}% (${ns.a}/${ns.n}). ${guidance(ns, target)}`);
    } else if (ns.status === STATUS.RISK) {
      add('important', 'subject-risk', s.hash, `${s.title} is at risk`, ns.missable === 0 ? `Missing the next class would put you below ${target}%.` : `You can miss only ${plural(ns.missable, 'more class', 'more classes')} and stay at ${target}%.`);
    }
  }
  return out;
}
