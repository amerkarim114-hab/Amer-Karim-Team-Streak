// Amer Karim Team Streak: daily study log, streaks and weekly totals for a study team (unofficial companion, not the team's own site).
(function (root) {
  var DAY = 86400000;
  function pd(s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function fd(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
  // entries: [{date:'YYYY-MM-DD', subject, minutes}]
  function validate(e) {
    if (!e || isNaN(pd(e.date || ''))) throw new Error('bad date');
    if (!e.subject || !String(e.subject).trim()) throw new Error('subject required');
    if (!(e.minutes > 0 && e.minutes <= 1440)) throw new Error('minutes must be 1..1440');
    return { date: e.date, subject: String(e.subject).trim(), minutes: Math.round(e.minutes) };
  }
  function byDay(entries) { var m = {}; entries.forEach(function (e) { m[e.date] = (m[e.date] || 0) + e.minutes; }); return m; }
  // A day counts if it has at least minMinutes. Current streak ends today, or yesterday if today is not logged yet.
  function streaks(entries, today, minMinutes) {
    minMinutes = minMinutes || 30; var m = byDay(entries), t = pd(today);
    var ok = function (ms) { return (m[fd(ms)] || 0) >= minMinutes; };
    var cur = 0, c = ok(t) ? t : t - DAY;
    while (ok(c)) { cur++; c -= DAY; }
    var days = Object.keys(m).filter(function (d) { return m[d] >= minMinutes; }).map(pd).sort(function (a, b) { return a - b; });
    var best = 0, run = 0, prev = null;
    days.forEach(function (d) { run = (prev !== null && d - prev === DAY) ? run + 1 : 1; if (run > best) best = run; prev = d; });
    return { current: cur, best: best };
  }
  // Week starts Saturday (Egypt). Returns minutes per subject and total for the week containing `today`.
  function weekStart(today) { var t = pd(today), wd = new Date(t).getUTCDay(); return t - ((wd + 1) % 7) * DAY; }
  function week(entries, today) {
    var s = weekStart(today), e = s + 7 * DAY, bySub = {}, total = 0;
    entries.forEach(function (x) { var t = pd(x.date); if (t >= s && t < e) { bySub[x.subject] = (bySub[x.subject] || 0) + x.minutes; total += x.minutes; } });
    return { start: fd(s), bySubject: bySub, total: total };
  }
  function countdown(examDate, today) { return Math.round((pd(examDate) - pd(today)) / DAY); }
  var api = { validate: validate, streaks: streaks, week: week, weekStart: weekStart, countdown: countdown, byDay: byDay, fd: fd, pd: pd };
  if (typeof module !== 'undefined') module.exports = api; else root.Streak = api;
})(this);
