const S=require('./lib.js'),a=require('assert');
const E=(d,m,s='Arabic')=>({date:d,subject:s,minutes:m});
// streak basics
let e=[E('2026-12-01',40),E('2026-12-02',30),E('2026-12-03',50)];
a.deepStrictEqual(S.streaks(e,'2026-12-03'),{current:3,best:3});
// today not logged yet: streak survives until end of today
a.deepStrictEqual(S.streaks(e,'2026-12-04'),{current:3,best:3});
// missed a full day: current resets
a.strictEqual(S.streaks(e,'2026-12-05').current,0);
// below minimum does not count; same-day entries add up
a.strictEqual(S.streaks([E('2026-12-01',20)],'2026-12-01').current,0);
a.strictEqual(S.streaks([E('2026-12-01',20),E('2026-12-01',15,'Maths')],'2026-12-01').current,1);
// best streak survives a gap, month boundary, leap handling
e=[E('2026-11-29',30),E('2026-11-30',30),E('2026-12-01',30),E('2026-12-05',30),E('2026-12-06',30)];
a.deepStrictEqual(S.streaks(e,'2026-12-06'),{current:2,best:3});
a.strictEqual(S.streaks([E('2028-02-28',30),E('2028-02-29',30),E('2028-03-01',30)],'2028-03-01').current,3);
// week starts Saturday: 2026-12-04 is Friday -> week began Sat 2026-11-28
a.strictEqual(new Date(S.pd('2026-12-04')).getUTCDay(),5);
a.strictEqual(S.week([],'2026-12-04').start,'2026-11-28');
a.strictEqual(S.week([],'2026-11-28').start,'2026-11-28'); // Saturday itself
a.strictEqual(S.week([],'2026-12-05').start,'2026-12-05'); // next Saturday starts new week
const w=S.week([E('2026-11-27',99),E('2026-11-28',60),E('2026-12-04',30,'Maths'),E('2026-12-05',99)],'2026-12-04');
a.deepStrictEqual(w,{start:'2026-11-28',bySubject:{Arabic:60,Maths:30},total:90});
// countdown, validation
a.strictEqual(S.countdown('2026-12-10','2026-12-04'),6);a.strictEqual(S.countdown('2026-12-04','2026-12-04'),0);
a.throws(()=>S.validate({date:'x',subject:'a',minutes:5}));a.throws(()=>S.validate({date:'2026-12-01',subject:' ',minutes:5}));
a.throws(()=>S.validate({date:'2026-12-01',subject:'a',minutes:0}));a.throws(()=>S.validate({date:'2026-12-01',subject:'a',minutes:2000}));
a.deepStrictEqual(S.validate({date:'2026-12-01',subject:' Arabic ',minutes:45.4}),E('2026-12-01',45));
// random: brute-force streak check
for(let i=0;i<300;i++){const days=[];for(let d=0;d<30;d++)if(Math.random()<.6)days.push(d);
 const es=days.map(d=>E(S.fd(S.pd('2026-11-01')+d*864e5),30+Math.floor(Math.random()*30)));
 let best=0,run=0,p=-9;days.forEach(d=>{run=d===p+1?run+1:1;best=Math.max(best,run);p=d});
 const r=S.streaks(es,'2026-11-30');a.strictEqual(r.best,best);
 let cur=0,c=29;if(!days.includes(29))c=28;while(days.includes(c)){cur++;c--}a.strictEqual(r.current,cur);}
console.log('ALL TESTS PASSED');
