'use strict';
const KEY='tank.v1';
const CATS=[['أكل وشرب','Food & drink'],['سكن وفواتير','Home & bills'],['مواصلات','Transport'],['صحة','Health'],['تعليم','Education'],['لبس','Clothes'],['خروجات','Outings'],['أقساط وديون','Loans & installments'],['هدايا وصدقة','Gifts & charity'],['أخرى','Other']];
const ASSETS=[['دهب عيار 24','Gold 24k','g'],['دهب عيار 21','Gold 21k','g'],['دولار','US dollars','usd'],['شهادات / وديعة','Certificates / deposit','egp'],['فلوس سلفتها لحد','Money I lent','egp'],['أخرى','Other','egp']];
const T={
ar:{app:'الخزان',all:'الكل',leftIn:'فاضل في الخزان في',noteBtn:'✎ ملاحظة',notePh:'مثلاً: فطار، غدا',months:'الشهور',entries:'كل الحركات',byMonth:'الشهر',byDay:'يوم بيوم',cashIn:'داخل',cashOut:'خارج',net:'الصافي',endCash:'السيولة آخر اليوم',dayNone:'مفيش حركات في اليوم ده',days:'كل الأيام',prevDay:'اليوم اللي قبله',nextDay:'اليوم اللي بعده',kbMic:'دوس على المايك 🎤 اللي في الكيبورد واتكلم، وبعدين دوس "حوّل لحركات"',micDenied:'المايك مقفول. افتح الإذن من الإعدادات وشغّل Siri والإملاء، أو استخدم مايك الكيبورد',noSpeech:'ماسمعتش حاجة، جرّب تاني',voice:'سجّل يومك بالصوت',voiceHint:'مثال: دفعت 50 مواصلات و120 أكل وقبضت 20 ألف',speak:'🎤 اتكلم',stop:'⏹ وقّف',convert:'حوّل لحركات',review:'راجع قبل الحفظ',saveAll:'سجّل الكل',remove:'شيل',repay:'سداد سلفة',loan:'سلفة',noneFound:'ملقتش أي مبلغ في الكلام',noMic:'المتصفح ده مش بيسمع. استخدم زرار المايك في كيبورد الموبايل جوه المربع',micPrivacy:'زرار اتكلم بيبعت الصوت لخدمة المتصفح (جوجل أو أبل)',noLoan:'ملقتش سلفة بالاسم ده بالمبلغ ده',fixRow:'راجع السطر',loans:'السلف',lentTotal:'فلوسك اللي عند الناس',who:'اسم الشخص',source:'السلفة دي',fromCash:'طلعت من السيولة دلوقتي',oldLoan:'قديمة، من قبل التطبيق',addLoan:'سجّل السلفة',settled:'خلّص ✓',lentOn:'استلف',paidBack:'رجّع',paidAmount:'رجّع كام؟',badLoan:'اكتب الاسم ومبلغ أكبر من صفر',badRepay:'اكتب مبلغ أكبر من صفر ومش أكتر من الباقي',tank:'الخزان',add:'تسجيل',wait:'قبل ما أشتري',assets:'أملاكي',more:'المزيد',left:'فاضل في الخزان الشهر ده',worth:'إجمالي اللي أملكه',cash:'السيولة',own:'أصول',grams:'جرام دهب 21',setGold:'اكتب سعر جرام 21 في "أملاكي" عشان تشوف فلوسك بالدهب',leaks:'أكتر حاجات بتاخد فلوسك',none:'لسه مفيش مصاريف الشهر ده',budget:'ميزانية',setBudget:'حدد ميزانية',over:'عدّيت الميزانية بـ',vs:'عن الشهر اللي فات',small:'المشتريات الصغيرة (أقل من 200)',times:'مرة',rate:'نسبة التوفير',emer:'شهور الطوارئ',emerNote:'السيولة ÷ متوسط مصروفك الشهري. الهدف 3 إلى 6 شهور',income:'دخل',expense:'مصروف',buy:'شراء أصل',sell:'بيع أصل',amount:'المبلغ (جنيه)',cat:'القسم',asset:'الأصل',qty:'الكمية',date:'التاريخ',note:'البيان',save:'سجّل',recent:'آخر الحركات',del:'مسح',sure:'تمسح؟',item:'عايز تشتري إيه؟',price:'سعره',park:'استنى 48 ساعة',work:'يوم شغل',hours:'ساعة وتقرر',ready:'تقدر تقرر دلوقتي',skip:'صرفت نظر',bought:'اشتريته',saved:'وفّرت من الحاجات اللي صرفت نظر عنها',needInc:'سجل دخلك عشان تعرف بكام يوم شغل',qtyNow:'عندك',qtyHint:'سيبها فاضية للمبالغ النقدية',unit:'سعر الوحدة النهارده',start:'عندك من قبل التطبيق',opening:'السيولة قبل أول حركة',backup:'نسخة احتياطية',export:'حفظ نسخة',import:'استرجاع نسخة',replace:'استرجاع النسخة هيمسح البيانات الحالية. تكمل؟',badFile:'الملف ده مش نسخة صحيحة',privacy:'بياناتك محفوظة على الجهاز ده بس. احفظ نسخة كل فترة',bad:'اكتب رقم أكبر من صفر',noQty:'معندكش الكمية دي',noSave:'الحفظ فشل، المساحة أو إعدادات المتصفح مانعة'},
en:{app:'The Tank',all:'All',leftIn:'Left in the tank in',noteBtn:'✎ Note',notePh:'e.g. breakfast, lunch',months:'Months',entries:'All entries',byMonth:'Month',byDay:'Day by day',cashIn:'Cash in',cashOut:'Cash out',net:'Net',endCash:'Cash at end of day',dayNone:'Nothing on this day',days:'All days',prevDay:'Previous day',nextDay:'Next day',kbMic:'Tap the 🎤 mic on your keyboard, speak, then tap "Turn into entries"',micDenied:'The mic is blocked. Allow it in Settings and turn on Siri and Dictation, or use the keyboard mic',noSpeech:'I heard nothing, try again',voice:'Say your day',voiceHint:'Example: paid 50 for uber, 120 for lunch and got 20k salary',speak:'🎤 Speak',stop:'⏹ Stop',convert:'Turn into entries',review:'Check before saving',saveAll:'Save all',remove:'Remove',repay:'Loan repayment',loan:'Loan',noneFound:'I found no amounts in that',noMic:'This browser cannot listen. Use the mic key on your phone keyboard inside the box',micPrivacy:'The Speak button sends audio to your browser\'s speech service (Google or Apple)',noLoan:'No open loan matches that name and amount',fixRow:'Check line',loans:'Loans',lentTotal:'Money people owe you',who:'Name',source:'This loan',fromCash:'Paid from my cash now',oldLoan:'Old, from before the app',addLoan:'Add loan',settled:'Settled ✓',lentOn:'Borrowed',paidBack:'Paid back',paidAmount:'How much was paid back?',badLoan:'Enter a name and an amount above zero',badRepay:'Enter an amount above zero, up to what is left',tank:'Tank',add:'Add',wait:'Before I buy',assets:'Assets',more:'More',left:'Left in the tank this month',worth:'Total I own',cash:'Cash',own:'Assets',grams:'grams of 21k gold',setGold:'Enter the 21k gram price under Assets to see your money in gold',leaks:'What takes most of your money',none:'No expenses this month yet',budget:'Budget',setBudget:'Set budget',over:'Over budget by',vs:'vs last month',small:'Small purchases (under 200)',times:'times',rate:'Savings rate',emer:'Emergency months',emerNote:'Cash ÷ average monthly spending. Aim for 3 to 6 months',income:'Income',expense:'Expense',buy:'Buy asset',sell:'Sell asset',amount:'Amount (EGP)',cat:'Category',asset:'Asset',qty:'Quantity',date:'Date',note:'Note',save:'Save',recent:'Recent entries',del:'Delete',sure:'Delete it?',item:'What do you want to buy?',price:'Price',park:'Wait 48 hours',work:'work days',hours:'hours until you decide',ready:'You can decide now',skip:'Skip it',bought:'I bought it',saved:'Saved by skipping',needInc:'Add your income to see the cost in work days',qtyNow:'You have',qtyHint:'Leave empty for money assets',unit:'Unit price today',start:'Owned before using the app',opening:'Cash before your first entry',backup:'Backup',export:'Save a backup',import:'Restore a backup',replace:'Restoring replaces your current data. Continue?',badFile:'This file is not a valid backup',privacy:'Your data stays on this device only. Save a backup now and then',bad:'Enter a number above zero',noQty:'You do not own that quantity',noSave:'Saving failed: storage is full or blocked'}};
Object.assign(T.ar,WEALTH_T.ar);Object.assign(T.en,WEALTH_T.en);Object.assign(T.ar,GAM_T.ar);Object.assign(T.en,GAM_T.en);Object.assign(T.ar,ZAK_T.ar);Object.assign(T.en,ZAK_T.en);
const blank=()=>({lang:'ar',opening:0,tx:[],base:[0,0,0,0,0,0],price:[0,0,0,1,1,1],budget:{},wait:[],skipped:0,loans:[],things:[],debts:[],history:{},gameya:[],learn:{},zakat:{since:'',debt:null,debtAt:0,on:{}}});
const latin=v=>String(v??'').trim().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/٫/g,'.').replace(/[,٬،\s]/g,'');
const invalid=v=>{const x=latin(v);return x!==''&&!(Number.isFinite(Number(x))&&Number(x)>=0)};
const num=v=>{const n=Number(typeof v==='string'?latin(v):v);return Number.isFinite(n)&&n>=0?n:0};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function clean(d){
  if(!d||!Array.isArray(d.tx)||!Array.isArray(d.base)||!Array.isArray(d.price))throw new Error('bad');
  const o=blank();o.lang=d.lang==='en'?'en':'ar';o.opening=num(d.opening);o.skipped=num(d.skipped);
  o.base=o.base.map((_,i)=>num(d.base[i]));o.price=o.price.map((v,i)=>i>2?1:num(d.price[i]));
  o.tx=d.tx.filter(x=>x&&['income','expense','buy','sell'].includes(x.type)&&/^\d{4}-\d\d-\d\d$/.test(x.date)).map(x=>({id:num(x.id),type:x.type,amount:num(x.amount),date:x.date,note:String(x.note||''),cat:CATS[x.cat]?Number(x.cat):9,asset:ASSETS[x.asset]?Number(x.asset):0,qty:num(x.qty)}));
  o.wait=(Array.isArray(d.wait)?d.wait:[]).map(w=>({id:num(w.id),name:String(w.name||''),price:num(w.price),at:num(w.at)}));
  o.loans=(Array.isArray(d.loans)?d.loans:[]).map(l=>({id:num(l.id),name:String(l.name||''),amount:num(l.amount),date:String(l.date||''),cash:l.cash!==false,note:String(l.note||''),paid:(Array.isArray(l.paid)?l.paid:[]).map(x=>({amount:num(x.amount),date:String(x.date||''),note:String(x.note||'')}))}));
  CATS.forEach((_,i)=>{const b=num(d.budget&&d.budget[i]);if(b)o.budget[i]=b});
  Object.entries(d.learn||{}).forEach(([k,v])=>{if(CATS[v])o.learn[k]=Number(v)});
  wealthClean(o,d);gamClean(o,d);zakatClean(o,d);
  return o;
}
let S=blank(),tab='tank',type='expense',openCat=null,armed=null,err='';
try{const raw=localStorage.getItem(KEY);if(raw)S=clean(JSON.parse(raw))}catch(e){try{localStorage.setItem(KEY+'.broken',localStorage.getItem(KEY))}catch(_){}}
const t=k=>T[S.lang][k], nm=a=>a[S.lang==='ar'?0:1];
const fmt=n=>(Math.round(n*100)/100).toLocaleString('en');
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const month=(back=0)=>{let [y,m]=today().split('-').map(Number);m-=back;while(m<1){m+=12;y--}return y+'-'+String(m).padStart(2,'0')};
const sum=a=>a.reduce((s,x)=>s+x.amount,0);
const of=(type,m)=>S.tx.filter(x=>x.type===type&&(!m||x.date.startsWith(m)));
const cash=()=>Math.round((S.opening+sum(of('income'))-sum(of('expense'))-sum(of('buy'))+sum(of('sell'))-sum(S.loans.filter(l=>l.cash))+S.loans.reduce((s,l)=>s+sum(l.paid),0)+wealthCash()+gamCash())*100)/100;
const owed=l=>Math.round((l.amount-sum(l.paid))*100)/100;
const lent=()=>S.loans.reduce((s,l)=>s+owed(l),0);
const shown=i=>i!==4||qty(4)>0;
const qty=(i,tx=S.tx)=>tx.reduce((q,x)=>x.asset===i&&x.type==='buy'?q+x.qty:x.asset===i&&x.type==='sell'?q-x.qty:q,S.base[i]);
const assetsValue=()=>ASSETS.reduce((s,_,i)=>s+qty(i)*S.price[i],0)+lent()+thingsValue()+gamMine();
const persist=()=>{S.history[month()]=net();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert(t('noSave'))}};
const opts=list=>list.map((a,i)=>list===ASSETS&&!shown(i)?'':`<option value="${i}">${nm(a)}</option>`).join('');
const gold=n=>S.price[1]?`<div class="gold">≈ ${fmt(n/S.price[1])} ${t('grams')}</div>`:'';

let period='month',day='',mon='',noting='';
const prevMonth=m=>{let [y,n]=m.split('-').map(Number);if(--n<1){n=12;y--}return y+'-'+String(n).padStart(2,'0')};
const nextMonth=m=>{let [y,n]=m.split('-').map(Number);if(++n>12){n=1;y++}return y+'-'+String(n).padStart(2,'0')};
const monthName=m=>new Date(m+'-15T12:00:00Z').toLocaleDateString(S.lang==='ar'?'ar-EG-u-nu-latn':'en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
const dayName=x=>new Date(x+'T12:00:00Z').toLocaleDateString(S.lang==='ar'?'ar-EG-u-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'});
function noteTarget(key){
  const [kind,id,i]=key.split(':');
  if(['thing','sold','debt','dpay'].includes(kind))return wealthNote(kind,Number(id),Number(i));
  if(['gam','gpay','ggot'].includes(kind))return gamNote(kind,Number(id),Number(i));
  if(kind==='tx')return S.tx.find(x=>x.id===Number(id));
  const l=S.loans.find(x=>x.id===Number(id));return kind==='loan'?l:l&&l.paid[Number(i)];
}
const noteUI=(key,note)=>noting===key?`<form data-form="note" data-key="${key}" class="row" novalidate><input name="note" value="${esc(note)}" placeholder="${t('notePh')}" aria-label="${t('note')}" style="min-width:0;flex:1"><button>${t('save')}</button></form>`
  :`<div class="row m"><span>${esc(note)}</span><button type="button" class="s" data-note="${key}">${t('noteBtn')}</button></div>`;
const entry=x=>`<div class="item"><div class="row"><span>${esc(x.label)}</span>${signed(x.in-x.out)}</div>${noteUI(x.key,x.note)}</div>`;
function allView(){
  const all=flows(),i=total(all,'in'),o=total(all,'out');
  const months=[...new Set(all.map(x=>x.date.slice(0,7)))].sort().reverse();
  const dates=[...new Set(all.map(x=>x.date))].sort().reverse();
  return `<div class="card"><div class="grid"><div><div class="m">${t('cashIn')}</div><div class="big good">${fmt(i)}</div></div><div><div class="m">${t('cashOut')}</div><div class="big bad">${fmt(o)}</div></div></div><div class="row"><span>${t('net')}</span>${signed(i-o)}</div></div>
  ${all.length?`<div class="card"><h2>${t('months')}</h2>${months.map(m=>{const l=all.filter(f=>f.date.startsWith(m)),a=total(l,'in'),b=total(l,'out');return `<div class="item"><div class="row"><button type="button" class="s" data-month="${m}">${monthName(m)}</button>${signed(a-b)}</div><div class="m">${t('cashIn')} ${fmt(a)} · ${t('cashOut')} ${fmt(b)}</div></div>`}).join('')}</div>
  <div class="card"><h2>${t('entries')}</h2>${dates.map(d=>`<div class="m" style="margin-top:10px">${dayName(d)}</div>${all.filter(x=>x.date===d).map(entry).join('')}`).join('')}</div>`:''}`;
}
const shift=(date,n)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
function flows(){
  const out=S.tx.map(x=>({date:x.date,in:x.type==='income'||x.type==='sell'?x.amount:0,out:x.type==='expense'||x.type==='buy'?x.amount:0,key:'tx:'+x.id,label:x.type==='expense'?nm(CATS[x.cat]):t(x.type)+(x.type==='income'?'':' · '+nm(ASSETS[x.asset])),note:x.note}));
  S.loans.forEach(l=>{if(l.cash)out.push({date:l.date,in:0,out:l.amount,label:t('loan')+' · '+l.name,note:l.note||'',key:'loan:'+l.id});l.paid.forEach((p,i)=>out.push({date:p.date,in:p.amount,out:0,label:t('repay')+' · '+l.name,note:p.note||'',key:'pay:'+l.id+':'+i}))});
  return out.concat(wealthFlows(),gamFlows());
}
const total=(list,k)=>list.reduce((s,x)=>s+x[k],0);
const signed=n=>`<bdi class="${n<0?'bad':'good'}">${n>0?'+':''}${fmt(n)}</bdi>`;
function dayView(){
  const all=flows(),d=day||today(),list=all.filter(x=>x.date===d),i=total(list,'in'),o=total(list,'out');
  const dates=[...new Set(all.map(x=>x.date))].sort().reverse();
  const name=dayName;
  return `<div class="card"><div class="row"><button type="button" data-day="${shift(d,-1)}" aria-label="${t('prevDay')}">${S.lang==='ar'?'→':'←'}</button><input type="date" id="day" value="${d}" aria-label="${t('date')}"><button type="button" data-day="${shift(d,1)}" aria-label="${t('nextDay')}">${S.lang==='ar'?'←':'→'}</button></div>
  <div style="text-align:center;margin:8px 0">${name(d)}</div>
  <div class="grid"><div><div class="m">${t('cashIn')}</div><div class="big good">${fmt(i)}</div></div><div><div class="m">${t('cashOut')}</div><div class="big bad">${fmt(o)}</div></div></div>
  <div class="row"><span>${t('net')}</span>${signed(i-o)}</div><div class="row m"><span>${t('endCash')}</span><bdi>${fmt(S.opening+total(all.filter(x=>x.date<=d),'in')-total(all.filter(x=>x.date<=d),'out'))}</bdi></div></div>
  <div class="card">${list.length?list.map(entry).join(''):`<div class="m">${t('dayNone')}</div>`}</div>
  ${dates.length?`<div class="card"><h2>${t('days')}</h2>${dates.map(x=>{const l=all.filter(f=>f.date===x),a=total(l,'in'),b=total(l,'out');return `<div class="item"><div class="row"><button type="button" class="s" data-day="${x}">${name(x)}</button>${signed(a-b)}</div><div class="m">${t('cashIn')} ${fmt(a)} · ${t('cashOut')} ${fmt(b)}</div></div>`}).join('')}</div>`:''}`;
}
function tankView(){
  const seg=`<div class="seg">${['day','month','all'].map(k=>`<button type="button" data-period="${k}" aria-pressed="${period===k}">${t(k==='month'?'byMonth':k==='day'?'byDay':'all')}</button>`).join('')}</div>`;
  return seg+(period==='day'?dayView():period==='all'?allView():monthView());
}
function monthView(){
  const m=mon||month(),inc=sum(of('income',m)),ex=of('expense',m),spent=sum(ex),paid=debtPaid(m),gIn=gamPaidIn(m),gOut=gamGotIn(m),left=Math.round((inc-spent-paid-gIn+gOut)*100)/100;
  const by=CATS.map((c,i)=>({i,v:sum(ex.filter(x=>x.cat===i)),prev:sum(of('expense',prevMonth(m)).filter(x=>x.cat===i))})).filter(c=>c.v).sort((a,b)=>b.v-a.v);
  const level=inc?Math.max(0,Math.min(1,left/inc)):0,h=level*180;
  const drips=by.slice(0,4).map((c,n)=>{const d=n%2?1:-1,x=n%2?160:40,y=60+n*34;return `<path d="M${x} ${y}q${d*22} 4 ${d*28} 32" fill="none" stroke="#f07a45" stroke-width="${2+8*c.v/spent}" stroke-linecap="round"/><text x="${x+d*30}" y="${y-6}" fill="#93a0b8" font-size="11" text-anchor="middle">${n+1}</text>`}).join('');
  const small=ex.filter(x=>x.amount<200);
  const months=[...new Set(of('expense').map(x=>x.date.slice(0,7)))];
  const avg=months.length?(sum(of('expense'))+debtPaid(''))/months.length:0;
  return (m===month()?zakatReminder()+gamReminders():'')+`<div class="row" style="margin-bottom:10px"><button type="button" data-month="${prevMonth(m)}">${S.lang==='ar'?'→':'←'}</button><b>${monthName(m)}</b><button type="button" data-month="${nextMonth(m)}">${S.lang==='ar'?'←':'→'}</button></div><div class="card"><svg viewBox="0 0 200 200" role="img" aria-label="${t('left')}"><rect x="42" width="116" y="${190-h}" height="${h}" fill="#2f9be0" opacity=".8"/><path d="M40 8V192H160V8" fill="none" stroke="#eef2f8" stroke-width="3"/>${drips}</svg>
  <div style="text-align:center"><div class="m">${m===month()?t('left'):t('leftIn')+' '+monthName(m)}</div><div class="big ${left<0?'bad':''}"><bdi>${fmt(left)}</bdi></div>${gold(left)}<div class="m">${t('monthFlow')}</div></div></div>
  <div class="card"><h2>${t('leaks')}</h2>${by.length?by.map((c,n)=>{const b=S.budget[c.i],diff=c.v-c.prev;return `<div class="item"><div class="row"><span>${n+1}. ${nm(CATS[c.i])}</span><b>${fmt(c.v)}</b></div><div class="bar"><i style="width:${100*c.v/by[0].v}%"></i></div>
  <div class="row m"><span>${c.prev?`<bdi class="${diff>0?'bad':'good'}">${diff>0?'+':''}${fmt(diff)}</bdi> ${t('vs')}`:''}</span><button type="button" class="s" data-budget="${c.i}">${b?t('budget')+' '+fmt(b):t('setBudget')}</button></div>
  ${b&&c.v>b?`<div role="alert">${t('over')} ${fmt(c.v-b)}</div>`:''}${openCat===c.i?`<form data-form="budget" class="row"><input name="v" type="text" inputmode="decimal" value="${b||''}" aria-label="${t('budget')}"><button>${t('save')}</button></form>`:''}</div>`}).join(''):`<div class="m">${t('none')}</div>`}
  ${small.length?`<div class="item">${t('small')}: <b>${fmt(sum(small))}</b> (${small.length} ${t('times')})</div>`:''}${paid?`<div class="item row"><span>${t('debtPay')}</span><b>${fmt(paid)}</b></div>`:''}${gIn?`<div class="item row"><span>${t('gamPaidLine')}</span><b>${fmt(gIn)}</b></div>`:''}${gOut?`<div class="item row"><span>${t('gamGotLine')}</span><b class="good">${fmt(gOut)}</b></div>`:''}</div>
  <div class="grid"><div class="card"><div class="m">${t('netWorth')}</div><b><bdi>${fmt(net())}</bdi></b>${gold(net())}<button type="button" class="s" data-tab="assets">${t('assets')}</button></div>
  <div class="card"><div class="m">${t('cash')}</div><b><bdi>${fmt(cash())}</bdi></b><div class="m">${t('own')}: ${fmt(assetsValue())}</div></div>
  <div class="card"><div class="m">${t('rate')}</div><b><bdi>${inc?Math.round(100*(inc-spent-paid)/inc)+'%':'–'}</bdi></b></div>
  <div class="card"><div class="m">${t('emer')}</div><b>${avg?fmt(Math.round(Math.max(0,cash())/avg*10)/10):'–'}</b></div></div><div class="m">${t('emerNote')}</div>`;
}
let said='',drafts=[],rec=null,voiceMsg='',typing=false;
const stopMic=()=>{if(rec){rec.onend=rec.onresult=rec.onerror=null;rec.stop();rec=null}};
const dayBack=n=>{const d=new Date(today()+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-n);return d.toISOString().slice(0,10)};
const sel=(k,list,v)=>`<select data-d="${k}" aria-label="${t(k==='cat'?'cat':'asset')}">${list.map((a,i)=>`<option value="${i}" ${i===v?'selected':''}>${nm(a)}</option>`).join('')}</select>`;
const field=(k,v,label,mode)=>`<input data-d="${k}" value="${esc(v||'')}" inputmode="${mode}" aria-label="${label}" placeholder="${label}" style="min-width:0;width:100%">`;
function voiceCard(){
  return `<div class="card"><h2>${t('voice')}</h2><textarea id="said" rows="3" placeholder="${t('voiceHint')}" style="width:100%;font:inherit;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:10px;padding:9px">${esc(said)}</textarea>
  <div class="seg"><button type="button" data-mic>${rec?t('stop'):t('speak')}</button><button type="button" data-convert>${t('convert')}</button></div><div class="m">${t('micPrivacy')}</div><div role="alert">${voiceMsg}</div>
  ${drafts.length?`<h2>${t('review')}</h2>${drafts.map((d,n)=>`<div class="item" data-row="${n}"><div class="grid"><select data-d="type" aria-label="type">${['expense','income','buy','sell','loan','repay','borrowed','gam','gamgot'].map(k=>`<option value="${k}" ${k===d.type?'selected':''}>${t(k)}</option>`).join('')}</select>${field('amount',d.amount,t('amount'),'decimal')}
  ${d.type==='expense'?sel('cat',CATS,d.cat):''}${d.type==='buy'||d.type==='sell'?sel('asset',ASSETS,d.asset)+(d.asset<3?field('qty',d.qty,t('qty'),'decimal'):''):''}${d.type==='loan'||d.type==='repay'||d.type==='borrowed'?field('name',d.name,t('who'),'text'):''}</div>
  ${field('note',d.note,t('note'),'text')}<div class="row m"><span>${d.date}</span><button type="button" class="s" data-drop="${n}">${t('remove')}</button></div></div>`).join('')}<button type="button" class="p" data-saveall>${t('saveAll')}</button>`:''}</div>`;
}
function mic(){
  if(rec){rec.stop();return}
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!SR||(ios&&navigator.standalone)){voiceMsg=t('kbMic');typing=true;return}
  rec=new SR();rec.lang=S.lang==='ar'?'ar-EG':'en-US';rec.continuous=!ios;rec.interimResults=ios;
  const before=said;
  rec.onresult=e=>{if(ios)said=(before+' '+Array.from(e.results,r=>r[0].transcript).join(' ')).trim();else for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)said=(said+' '+e.results[i][0].transcript).trim();const box=document.getElementById('said');if(box)box.value=said};
  rec.onerror=e=>{voiceMsg=t(e.error==='no-speech'?'noSpeech':/not-allowed/.test(e.error)?'micDenied':'kbMic');rec=null;render()};
  rec.onend=()=>{rec=null;render()};
  try{rec.start()}catch(_){rec=null;voiceMsg=t('kbMic');typing=true}
}
// remember the category you picked for a word, and use it next time
const learnKeys=note=>String(note).split(/\s+/).map(w=>norm(w).replace(/^و?(ال)?/,'')).filter(w=>w.length>2);
const builtIn=w=>has(w,CAT_WORDS.join('|'));
const learned=d=>{if(d.type!=='expense')return d;const k=learnKeys(d.note).find(w=>Object.prototype.hasOwnProperty.call(S.learn,w));return k?{...d,cat:S.learn[k]}:d};
function convert(){drafts=parseSpeech(said).map(x=>learned({...x,date:dayBack(x.day)}));voiceMsg=drafts.length?'':t('noneFound')}
function saveDrafts(){
  const next=JSON.parse(JSON.stringify({tx:S.tx,loans:S.loans,price:S.price,debts:S.debts,gameya:S.gameya}));
  for(let n=0;n<drafts.length;n++){
    const d=drafts[n],amount=num(d.amount),trade=d.type==='buy'||d.type==='sell';
    const q=!trade?0:d.asset>=3?amount:num(d.qty),name=String(d.name||'').trim();
    const fail=why=>{voiceMsg=`${t('fixRow')} ${n+1}: ${why}`};
    if(!amount||invalid(d.amount)||(trade&&!q))return fail(t('bad'));
    if(d.type==='loan'){if(!name)return fail(t('badLoan'));next.loans.push({id:newId(),name,amount,date:d.date,cash:true,note:d.note,paid:[]})}
    else if(d.type==='borrowed'){next.debts.push({id:newId(),name:name||t('borrowed'),amount,date:d.date,cash:true,note:d.note,paid:[]})}
    else if(d.type==='gam'||d.type==='gamgot'){if(!gamApply(next.gameya,d.type,amount,d.date,d.note))return fail(t('gamWhich'))}
    else if(d.type==='repay'){const l=next.loans.find(x=>norm(x.name)===norm(name)&&x.amount-sum(x.paid)>=amount-1e-9);if(!l)return fail(t('noLoan'));l.paid.push({amount,date:d.date,note:d.note})}
    else{if(d.type==='sell'&&q>qty(d.asset,next.tx)+1e-9)return fail(t('noQty'));
      if(d.type==='buy'&&d.asset<3&&!next.price[d.asset])next.price[d.asset]=Math.round(amount/q*100)/100;
      next.tx.push({id:newId(),type:d.type,amount,date:d.date,note:d.note,cat:d.cat,asset:d.asset,qty:q})}
  }
  drafts.forEach(d=>{if(d.fixed&&d.type==='expense')learnKeys(d.note).filter(w=>!builtIn(w)).forEach(w=>S.learn[w]=d.cat)});
  Object.assign(S,next);persist();drafts=[];said='';voiceMsg='';
}
function addView(){
  const trade=type==='buy'||type==='sell';
  const list=[...S.tx].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
  return `${voiceCard()}<div class="seg">${['expense','income','buy','sell'].map(k=>`<button type="button" data-type="${k}" aria-pressed="${type===k}">${t(k)}</button>`).join('')}</div>
  <form class="card" data-form="tx" novalidate><label>${t('amount')}<input name="amount" type="text" inputmode="decimal"></label>
  ${type==='expense'?`<label>${t('cat')}<select name="cat">${opts(CATS)}</select></label>`:''}
  ${trade?`<label>${t('asset')}<select name="asset">${opts(ASSETS)}</select></label><label>${t('qty')}<input name="qty" placeholder="${t('qtyHint')}" type="text" inputmode="decimal"></label>`:''}
  <label>${t('date')}<input name="date" type="date" value="${today()}"></label><label>${t('note')}<input name="note"></label><div role="alert">${err}</div><button class="p">${t('save')}</button></form>
  ${list.length?`<div class="card"><h2>${t('recent')}</h2>${list.map(x=>`<div class="item row"><div>${x.type==='expense'?nm(CATS[x.cat]):t(x.type)+(x.type==='income'?'':' · '+nm(ASSETS[x.asset]))}<div class="m">${x.date}</div>${noteUI('tx:'+x.id,x.note)}</div><div class="row"><b>${fmt(x.amount)}</b><button type="button" class="s" data-del="${x.id}">${armed===x.id?t('sure'):t('del')}</button></div></div>`).join('')}</div>`:''}`;
}
function waitView(){
  const last=[0,1,2].map(i=>sum(of('income',month(i)))).find(v=>v)||0;
  return `<form class="card" data-form="wait" novalidate><label>${t('item')}<input name="name"></label><label>${t('price')}<input name="price" type="text" inputmode="decimal"></label><div role="alert">${err}</div><button class="p">${t('park')}</button></form>
  ${S.wait.map(w=>{const h=Math.ceil((w.at+1728e5-Date.now())/36e5);return `<div class="card"><div class="row"><b>${esc(w.name)}</b><b>${fmt(w.price)}</b></div><div class="m">${last?fmt(Math.round(w.price/(last/22)*10)/10)+' '+t('work'):t('needInc')}</div>${gold(w.price)}<div>${h>0?h+' '+t('hours'):t('ready')}</div><div class="seg"><button type="button" data-skip="${w.id}">${t('skip')}</button><button type="button" data-bought="${w.id}">${t('bought')}</button></div></div>`}).join('')}
  <div class="card"><div class="m">${t('saved')}</div><div class="big good">${fmt(S.skipped)}</div>${gold(S.skipped)}</div>`;
}
function loansView(){
  const list=[...S.loans].sort((a,b)=>(owed(b)>0)-(owed(a)>0)||b.date.localeCompare(a.date));
  return `<div class="card"><div class="m">${t('lentTotal')}</div><div class="big">${fmt(lent())}</div>${gold(lent())}</div>
  <form class="card" data-form="loan" novalidate><label>${t('who')}<input name="name"></label><label>${t('amount')}<input name="amount" type="text" inputmode="decimal"></label><label>${t('date')}<input name="date" type="date" value="${today()}"></label>
  <label>${t('note')}<input name="note"></label>
  <label>${t('source')}<select name="cash"><option value="1">${t('fromCash')}</option><option value="0">${t('oldLoan')}</option></select></label><div role="alert">${err}</div><button class="p">${t('addLoan')}</button></form>
  ${list.map(l=>`<div class="card"><div class="row"><b>${esc(l.name)}</b><b class="${owed(l)>0?'gold':'good'}">${owed(l)>0?fmt(owed(l)):t('settled')}</b></div>
  <div class="m">${t('lentOn')} ${fmt(l.amount)} · ${esc(l.date)}</div>${noteUI('loan:'+l.id,l.note||'')}${l.paid.map((x,i)=>`<div class="m good">${t('paidBack')} ${fmt(x.amount)} · ${esc(x.date)}</div>${noteUI('pay:'+l.id+':'+i,x.note||'')}`).join('')}
  ${owed(l)>0?`<form data-form="repay" data-id="${l.id}" class="row" novalidate><input name="v" type="text" inputmode="decimal" style="min-width:0;flex:1" placeholder="${t('paidAmount')}" aria-label="${t('paidAmount')}"><input name="note" style="min-width:0;flex:1" placeholder="${t('note')}" aria-label="${t('note')}"><button>${t('save')}</button></form><div role="alert"></div>`:''}
  <button type="button" class="s" data-unloan="${l.id}">${armed===l.id?t('sure'):t('del')}</button></div>`).join('')}`;
}
function moreView(){
  return `<form class="card" data-form="opening" novalidate><label>${t('opening')}<input name="v" type="text" inputmode="decimal" value="${S.opening||''}"></label><button class="p">${t('save')}</button></form>
  <div class="card"><h2>${t('backup')}</h2><p class="m">${t('privacy')}</p><button type="button" class="p" data-export>${t('export')}</button><label>${t('import')}<input type="file" id="file" accept=".json,application/json"></label><div role="alert">${err}</div></div>`;
}
const VIEWS={tank:tankView,add:addView,loans:circlesView,wait:waitView,assets:wealthView,more:moreView};
function render(){
  document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';
  document.getElementById('title').textContent=t('app');document.getElementById('lang').textContent=S.lang==='ar'?'English':'عربي';
  document.getElementById('view').innerHTML=VIEWS[tab]();
  document.getElementById('nav').innerHTML=Object.keys(VIEWS).map(k=>`<button type="button" data-tab="${k}" ${k===tab?'aria-current="page"':''}>${t(k)}</button>`).join('');
}
const newId=()=>Date.now()+Math.floor(Math.random()*1000);
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id==='lang'){S.lang=S.lang==='ar'?'en':'ar';persist()}
  else if(d.tab){stopMic();voiceMsg='';tab=d.tab;openCat=armed=null;noting=mon=form='';openAsset=-1}
  else if(d.mic!==undefined){voiceMsg='';mic()}
  else if(d.convert!==undefined){if(rec){rec.onend=()=>{rec=null;convert();render()};rec.stop()}else convert()}
  else if(d.drop!==undefined){drafts.splice(Number(d.drop),1);voiceMsg=''}
  else if(d.saveall!==undefined){saveDrafts()}
  else if(d.period){period=d.period;mon='';noting=''}
  else if(d.month){mon=d.month;period='month'}
  else if(d.note){noting=d.note}
  else if(d.day)day=d.day;
  else if(d.type)type=d.type;
  else if(d.budget!==undefined)openCat=Number(d.budget);
  else if(d.del){const id=Number(d.del);
    if(armed!==id)armed=id;
    else{const rest=S.tx.filter(x=>x.id!==id);armed=null;
      if(ASSETS.some((_,i)=>qty(i,rest)<-1e-9)){err=t('noQty')}else{S.tx=rest;persist();err=''}
      render();return}}
  else if(d.unloan){const id=Number(d.unloan);if(armed!==id)armed=id;else{S.loans=S.loans.filter(l=>l.id!==id);armed=null;persist()}}
  else if(d.skip){const w=S.wait.find(x=>x.id===Number(d.skip));S.skipped+=w.price;S.wait=S.wait.filter(x=>x!==w);persist()}
  else if(d.bought){const w=S.wait.find(x=>x.id===Number(d.bought));S.tx.push({id:newId(),type:'expense',amount:w.price,date:today(),note:w.name,cat:9,asset:0,qty:0});S.wait=S.wait.filter(x=>x!==w);persist()}
  else if(d.export!==undefined){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='tank-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return}
  else if(!wealthClick(d)&&!gamClick(d)&&!zakatClick(d))return;
  err='';render();
  if(typing){typing=false;document.getElementById('said')?.focus()}
});
document.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),kind=f.dataset.form;err='';
  if(kind.startsWith('w-')){wealthSubmit(f,kind,v);return}
  if(kind.startsWith('g-')){gamSubmit(f,kind,v);return}
  if(['budget','asset','opening'].includes(kind)&&Object.values(v).some(invalid)){alert(t('bad'));return}
  if(kind==='note'){const x=noteTarget(f.dataset.key);if(x){x.note=v.note.trim();persist()}noting='';render();return}
  if(kind==='tx'){
    const amount=num(v.amount),trade=type==='buy'||type==='sell',asset=Number(v.asset||0),q=num(v.qty)||(trade&&asset>=3&&!latin(v.qty)?amount:0);
    if(!amount||(trade&&(!q||invalid(v.qty)))||!v.date)err=t('bad');
    else if(type==='sell'&&q>qty(asset)+1e-9)err=t('noQty');
    else{if(type==='buy'&&asset<3&&!S.price[asset])S.price[asset]=Math.round(amount/q*100)/100;S.tx.push({id:newId(),type,amount,date:v.date,note:v.note.trim(),cat:Number(v.cat||9),asset,qty:trade?q:0});persist()}
    if(err){f.querySelector('[role=alert]').textContent=err;err='';return}
  }else if(kind==='loan'){
    if(!v.name.trim()||!num(v.amount)||!v.date){f.querySelector('[role=alert]').textContent=t('badLoan');return}
    S.loans.push({id:newId(),name:v.name.trim(),amount:num(v.amount),date:v.date,cash:v.cash==='1',note:v.note.trim(),paid:[]});persist();
  }else if(kind==='repay'){
    const l=S.loans.find(x=>x.id===Number(f.dataset.id)),n=num(v.v);
    if(!l||!n||n>owed(l)){f.nextElementSibling.textContent=t('badRepay');return}
    l.paid.push({amount:n,date:today(),note:v.note.trim()});persist();
  }else if(kind==='wait'){
    if(!v.name.trim()||!num(v.price)){f.querySelector('[role=alert]').textContent=t('bad');return}
    S.wait.unshift({id:newId(),name:v.name.trim(),price:num(v.price),at:Date.now()});persist();
  }else if(kind==='budget'){const n=num(v.v);if(n)S.budget[openCat]=n;else delete S.budget[openCat];openCat=null;persist()}
  else if(kind==='asset'){const i=Number(f.dataset.i),old=S.base[i];S.base[i]=num(v.base);if(qty(i)<-1e-9){S.base[i]=old;alert(t('noQty'))}if(i<3)S.price[i]=num(v.price);persist()}
  else if(kind==='opening'){S.opening=num(v.v);persist()}
  render();
});
document.addEventListener('change',async e=>{
  if(zakatChange(e.target)){setTimeout(render,250);return}
  if(e.target.id==='day'){day=e.target.value;render();return}
  if(e.target.id!=='file'||!e.target.files[0])return;
  try{const data=clean(JSON.parse(await e.target.files[0].text()));if(!confirm(t('replace')))return;S=data;err='';persist()}catch(_){err=t('badFile')}
  render();
});
document.addEventListener('input',e=>{
  if(e.target.id==='said'){said=e.target.value;return}
  const k=e.target.dataset.d;if(!k)return;const d=drafts[Number(e.target.closest('[data-row]').dataset.row)];
  d[k]=k==='cat'||k==='asset'?Number(e.target.value):e.target.value;
  if(k==='cat')d.fixed=true;
  if(k==='type'||k==='asset')render();
});
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{S=clean(JSON.parse(e.newValue));render()}catch(_){}}});
render();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js');
