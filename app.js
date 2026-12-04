(function(){var K='amer-karim-team-streak',$=function(i){return document.getElementById(i)};
var st=JSON.parse(localStorage.getItem(K)||'null')||{entries:[],mm:30,exam:''};
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function save(){localStorage.setItem(K,JSON.stringify(st))}
function draw(){var t=today(),s=Streak.streaks(st.entries,t,st.mm),w=Streak.week(st.entries,t);
$('cur').textContent=s.current;$('best').textContent=s.best;$('wk').textContent=w.total;$('mm').value=st.mm;$('exam').value=st.exam;
$('cd').textContent=st.exam?(Streak.countdown(st.exam,t)>=0?'باقي على الامتحان '+Streak.countdown(st.exam,t)+' يوم':'الامتحان عدّى'):'';
var mx=Math.max.apply(null,Object.values(w.bySubject).concat([1]));
$('subs').innerHTML=Object.keys(w.bySubject).map(function(n){return '<div>'+esc(n)+' '+w.bySubject[n]+' د<div class="bar" style="width:'+(w.bySubject[n]/mx*100)+'%"></div></div>'}).join('');
$('list').innerHTML=st.entries.slice().reverse().slice(0,15).map(function(e){return '<div class="it"><span>'+e.date+' | '+esc(e.subject)+'</span><span>'+e.minutes+' د</span></div>'}).join('')||'لسه مفيش تسجيلات'}
$('date').value=today();
$('add').onclick=function(){$('err').textContent='';try{st.entries.push(Streak.validate({date:$('date').value,subject:$('subject').value,minutes:+$('min').value}));save();draw()}catch(e){$('err').textContent='خطأ: '+e.message}};
$('mm').onchange=function(){st.mm=Math.max(1,+$('mm').value||30);save();draw()};$('exam').onchange=function(){st.exam=$('exam').value;save();draw()};
$('clr').onclick=function(){if(confirm('مسح كل التسجيلات؟')){st.entries=[];save();draw()}};
$('exp').onclick=function(){var c='date,subject,minutes\n'+st.entries.map(function(e){return e.date+',"'+e.subject.replace(/"/g,'""')+'",'+e.minutes}).join('\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download='amer-karim-team-streak.csv';a.click()};
draw()})();
