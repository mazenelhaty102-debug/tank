'use strict';
// Gam'eya: a savings circle. Everyone pays monthly; each month one member takes the whole pot.
// Position = what I paid in minus what I took out: positive is mine, negative I still owe.
const GAM_T={ar:{gamOpen:'افتح وسجّل قسط',gamgot:'قبض جمعية',loans:'سلف وجمعية',loansSeg:'السلف',gam:'الجمعية',gamNew:'+ ضيف جمعية',gamName:'اسم الجمعية أو المنظم',gamAmount:'بتدفع كام في الشهر',gamMonths:'مدتها كام شهر',gamStart:'أول قسط في شهر',gamTurn:'دورك رقم كام (الشهر اللي هتقبض فيه)',gamDone:'دفعت كام شهر قبل التطبيق (سيبها فاضية = كل الشهور اللي فاتت)',gamHad:'قبضتها قبل كده؟',no:'لأ',yesBefore:'أيوه، قبل ما أسجلها هنا',gamBad:'راجع البيانات: المبلغ أكبر من صفر، المدة من 2 لـ 60 شهر، الدور جوه المدة',gamPay:'دفعت قسط',gamGet:'قبضت الجمعية',gamUndoPay:'تراجع عن آخر قسط',gamUndoGet:'تراجع عن القبض',gamMine:'ليك في الجمعية',gamOwe:'عليك للجمعية',gamPot:'هتقبض',gotPot:'قبضت',turnIn:'دورك',paidOf:'دفعت',monthsWord:'شهر',gamDue:'قسط مستحق',lateBy:'متأخر',yourTurn:'دورك في القبض جه',gamDoneAll:'خلصت ✓',changeTurn:'غيّر دوري',gamPaidLine:'قسط جمعية',gamGotLine:'قبض جمعية',gamLayer:'فلوسك في الجمعية',gamWhich:'ملقتش جمعية مناسبة. ضيفها الأول في "سلف وجمعية"، ولازم المبلغ يساوي القسط أو مبلغ القبض',gamHint:'القسط والقبض سجّلهم هنا بس، مش كمصروف أو دخل'},
en:{gamOpen:'Open and record a payment',gamgot:'Gam\'eya pot',loans:'Loans & gam\'eya',loansSeg:'Loans',gam:'Gam\'eya',gamNew:'+ Add a gam\'eya',gamName:'Name or organiser',gamAmount:'You pay per month',gamMonths:'How many months',gamStart:'First payment month',gamTurn:'Your turn number (the month you take the pot)',gamDone:'Months paid before the app (empty = all past months)',gamHad:'Did you already take the pot?',no:'No',yesBefore:'Yes, before adding it here',gamBad:'Check: amount above zero, 2 to 60 months, turn inside that range',gamPay:'Paid',gamGet:'I took the pot',gamUndoPay:'Undo last payment',gamUndoGet:'Undo taking the pot',gamMine:'The gam\'eya holds for you',gamOwe:'You still owe the gam\'eya',gamPot:'You will take',gotPot:'You took',turnIn:'Your turn',paidOf:'Paid',monthsWord:'months',gamDue:'Payment due',lateBy:'Late',yourTurn:'It is your turn to take the pot',gamDoneAll:'Finished ✓',changeTurn:'Change my turn',gamPaidLine:'Gam\'eya payment',gamGotLine:'Gam\'eya pot',gamLayer:'Your money in gam\'eya',gamWhich:'No matching gam\'eya. Add it first under "Loans & gam\'eya"; the amount must equal the payment or the pot',gamHint:'Record payments and the pot here only, not as expense or income'}};
let loanSeg='loans';
const addMonths=(m,n)=>{let [y,x]=m.split('-').map(Number);x+=n-1;return (y+Math.floor(x/12))+'-'+String((x%12+12)%12+1).padStart(2,'0')};
const monthsBetween=(a,b)=>(Number(b.slice(0,4))-Number(a.slice(0,4)))*12+Number(b.slice(5))-Number(a.slice(5));
const pot=g=>g.amount*g.months;
const position=g=>Math.round((sum(g.paid)-(g.got?pot(g):0))*100)/100;
const gamMine=()=>S.gameya.reduce((s,g)=>s+Math.max(0,position(g)),0);
const gamOwed=()=>S.gameya.reduce((s,g)=>s+Math.max(0,-position(g)),0);
const gamCash=()=>S.gameya.reduce((s,g)=>s+(g.got&&g.got.cash?pot(g):0)-sum(g.paid.filter(p=>p.cash)),0);
const gamPaidIn=m=>S.gameya.reduce((s,g)=>s+sum(g.paid.filter(p=>p.cash&&p.date.startsWith(m))),0);
const gamGotIn=m=>S.gameya.reduce((s,g)=>s+(g.got&&g.got.cash&&g.got.date.startsWith(m)?pot(g):0),0);
const gamFinished=g=>!!g.got&&g.paid.length>=g.months;
const overdue=g=>Math.max(0,Math.min(g.months,monthsBetween(g.start,month())+1)-g.paid.length);
const turnCame=g=>!g.got&&month()>=addMonths(g.start,g.turn-1);
function gamClean(o,d){
  const date=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v:'1970-01-01';
  o.gameya=(Array.isArray(d.gameya)?d.gameya:[]).map(g=>{const months=Math.min(60,Math.max(2,Math.round(num(g.months))));return {id:num(g.id),name:String(g.name||''),amount:num(g.amount),months,turn:Math.min(months,Math.max(1,Math.round(num(g.turn)))),start:/^\d{4}-(0[1-9]|1[0-2])$/.test(g.start)?g.start:month(),note:String(g.note||''),hidden:!!g.hidden,
    paid:(Array.isArray(g.paid)?g.paid:[]).slice(0,months).map(p=>({amount:num(p.amount),date:date(p.date),cash:!!p.cash,note:String(p.note||'')})),
    got:g.got?{date:date(g.got.date),cash:!!g.got.cash,note:String(g.got.note||'')}:null}});
}
function gamFlows(){
  const out=[];
  S.gameya.forEach(g=>{g.paid.forEach((p,i)=>{if(p.cash)out.push({date:p.date,in:0,out:p.amount,key:'gpay:'+g.id+':'+i,label:t('gamPaidLine')+' · '+g.name,note:p.note})});
    if(g.got&&g.got.cash)out.push({date:g.got.date,in:pot(g),out:0,key:'ggot:'+g.id,label:t('gamGotLine')+' · '+g.name,note:g.got.note})});
  return out;
}
function gamNote(kind,id,i){
  const g=S.gameya.find(x=>x.id===id);
  return !g?g:kind==='gam'?g:kind==='gpay'?g.paid[i]:g.got;
}
const gButton=(a,id,label,cls='s')=>`<button type="button" class="${cls}" data-g="${a}" data-id="${id}">${label}</button>`;
const dueLine=g=>{const late=overdue(g);return `${late>1?t('lateBy')+' '+late+' '+t('monthsWord'):t('gamDue')} · ${fmt(g.amount*Math.max(1,late))}`};
function gamCard(g){
  const p=position(g),k=g.paid.length,turn=addMonths(g.start,g.turn-1);
  const dots=Array.from({length:g.months},(_,i)=>`<i title="${monthName(addMonths(g.start,i))}" style="display:inline-block;width:14px;height:14px;margin:2px;border-radius:50%;background:${i<k?'var(--ok)':'var(--bg)'};border:2px solid ${i===g.turn-1?'var(--gold)':'var(--line)'}"></i>`).join('');
  return `<div class="card"><div class="row"><b>${esc(g.name)}</b><span>${fmt(g.amount)} × ${g.months}</span></div>
  <div style="margin:8px 0" role="img" aria-label="${t('paidOf')} ${k} / ${g.months}">${dots}</div>
  <div class="m">${t('paidOf')} ${k} / ${g.months} · ${t('turnIn')}: <span class="gold">${monthName(turn)}</span></div>
  <div class="row"><span>${g.got?t('gotPot'):t('gamPot')}</span><b class="gold">${fmt(pot(g))}</b></div>
  ${p?`<div class="row"><span>${t(p>0?'gamMine':'gamOwe')}</span><b class="${p>0?'good':'bad'}">${fmt(Math.abs(p))}</b></div>`:''}
  ${gamFinished(g)?`<div class="good">${t('gamDoneAll')}</div>`:''}${overdue(g)?`<div class="bad">${dueLine(g)}</div>`:''}${turnCame(g)?`<div class="gold">${t('yourTurn')}</div>`:''}
  ${noteUI('gam:'+g.id,g.note)}
  <div class="seg" style="margin:8px 0 0">${k<g.months?gButton('pay',g.id,t('gamPay')+' '+monthName(addMonths(g.start,k)),''):''}${g.got?'':gButton('get',g.id,t('gamGet'),'')}</div>
  ${g.paid.map((x,i)=>x.cash?`<div class="m good">${t('gamPaidLine')} ${fmt(x.amount)} · ${x.date}</div>${noteUI('gpay:'+g.id+':'+i,x.note)}`:'').join('')}
  ${g.got&&g.got.cash?`<div class="m gold">${t('gamGotLine')} ${fmt(pot(g))} · ${g.got.date}</div>${noteUI('ggot:'+g.id,g.got.note)}`:''}
  <div class="seg" style="margin:8px 0 0">${k?gButton('unpay',g.id,t('gamUndoPay')):''}${g.got?gButton('unget',g.id,t('gamUndoGet')):gButton('turn',g.id,t('changeTurn'))}${gamFinished(g)?gButton('hide',g.id,t('hide')):gButton('del',g.id,armed===g.id?t('sure'):t('del'))}</div>
  ${form==='turn:'+g.id?`<form data-form="g-turn" data-id="${g.id}" class="row" novalidate><input name="v" type="text" inputmode="numeric" value="${g.turn}" aria-label="${t('gamTurn')}" style="min-width:0;flex:1"><button>${t('save')}</button></form><div role="alert"></div>`:''}</div>`;
}
function gameyaView(){
  const mine=gamMine(),owe=gamOwed();
  return `${mine||owe?`<div class="card"><div class="grid"><div><div class="m">${t('gamMine')}</div><div class="big good">${fmt(mine)}</div></div><div><div class="m">${t('gamOwe')}</div><div class="big bad">${fmt(owe)}</div></div></div></div>`:''}
  ${S.gameya.filter(g=>!g.hidden).map(gamCard).join('')}
  <div class="card">${form==='gam'?`<form data-form="g-new" novalidate>${field2('name',t('gamName'))}${field2('amount',t('gamAmount'),money)}${field2('months',t('gamMonths'),'type="text" inputmode="numeric"')}${field2('start',t('gamStart'),`type="month" value="${month()}"`)}${field2('turn',t('gamTurn'),'type="text" inputmode="numeric"')}${field2('done',t('gamDone'),'type="text" inputmode="numeric"')}<label>${t('gamHad')}<select name="had"><option value="0">${t('no')}</option><option value="1">${t('yesBefore')}</option></select></label>${field2('note',t('note'))}<div class="m">${t('gamHint')}</div><div role="alert"></div><button class="p">${t('save2')}</button></form>`:gButton('new',0,t('gamNew'),'p')}</div>`;
}
function gamAssets(){
  return `<div class="card"><h2>${t('gam')}</h2>${S.gameya.filter(g=>!g.hidden).map(g=>{const p=position(g);return `<div class="item"><div class="row"><span>${esc(g.name)}<div class="m">${t('paidOf')} ${g.paid.length} / ${g.months} · ${t('turnIn')}: ${monthName(addMonths(g.start,g.turn-1))}</div></span><span style="text-align:end"><div class="m">${p?t(p>0?'gamMine':'gamOwe'):''}</div><b class="${p<0?'bad':'good'}">${fmt(Math.abs(p))}</b></span></div>${gButton('open',g.id,t('gamOpen'))}</div>`}).join('')}
  ${S.gameya.some(g=>!g.hidden)?'':gButton('add',0,t('gamNew'),'p')}</div>`;
}
function circlesView(){
  return `<div class="seg">${[['loans','loansSeg'],['gam','gam']].map(([k,l])=>`<button type="button" data-g="seg-${k}" aria-pressed="${loanSeg===k}">${t(l)}</button>`).join('')}</div>${loanSeg==='gam'?gameyaView():loansView()}`;
}
function gamReminders(){
  return S.gameya.filter(g=>overdue(g)||turnCame(g)).map(g=>`<div class="card row"><div><b>${esc(g.name)}</b>${overdue(g)?`<div class="bad">${dueLine(g)}</div>`:''}${turnCame(g)?`<div class="gold">${t('yourTurn')} · ${fmt(pot(g))}</div>`:''}</div>${gButton('open',g.id,t('gam'))}</div>`).join('');
}
function gamClick(d){
  if(!d.g)return false;
  const id=Number(d.id),g=S.gameya.find(x=>x.id===id);
  if(d.g.startsWith('seg-')){loanSeg=d.g.slice(4);form=noting='';armed=null}
  else if(d.g==='open'){tab='loans';loanSeg='gam';form=''}
  else if(d.g==='new')form='gam';
  else if(d.g==='add'){tab='loans';loanSeg='gam';form='gam'}
  else if(d.g==='turn')form=form==='turn:'+id?'':'turn:'+id;
  else if(d.g==='del'){if(armed!==id)armed=id;else{S.gameya=S.gameya.filter(x=>x!==g);armed=null;persist()}}
  else if(g){
    noting='';
    if(d.g==='pay'&&g.paid.length<g.months)g.paid.push({amount:g.amount,date:today(),cash:true,note:''});
    else if(d.g==='unpay')g.paid.pop();
    else if(d.g==='get'&&!g.got)g.got={date:today(),cash:true,note:''};
    else if(d.g==='unget')g.got=null;
    else if(d.g==='hide')g.hidden=true;
    persist();
  }
  return true;
}
function gamSubmit(f,kind,v){
  const fail=why=>{(f.querySelector('[role=alert]')||f.nextElementSibling).textContent=why};
  const int=x=>/^\d+$/.test(latin(x))?Number(latin(x)):NaN;
  if(kind==='g-turn'){
    const g=S.gameya.find(x=>x.id===Number(f.dataset.id)),n=int(v.v);
    if(!g||!(n>=1&&n<=g.months))return fail(t('gamBad'));
    g.turn=n;
  }else{
    const name=v.name.trim(),amount=num(v.amount),months=int(v.months),turn=int(v.turn),start=latin(v.start);
    const since=/^\d{4}-(0[1-9]|1[0-2])$/.test(start)?monthsBetween(start,month()):NaN;
    const past=Math.max(0,Math.min(months,since));
    const done=latin(v.done)?int(v.done):past;
    if(!name||!amount||invalid(v.amount)||!(months>=2&&months<=60)||!(turn>=1&&turn<=months)||!(done>=0&&done<=Math.min(months,Math.max(0,since+1))))return fail(t('gamBad'));
    S.gameya.push({id:newId(),name,amount,months,turn,start,note:v.note.trim(),hidden:false,paid:Array.from({length:done},()=>({amount,date:'1970-01-01',cash:false,note:''})),got:v.had==='1'?{date:'1970-01-01',cash:false,note:''}:null});
  }
  form='';persist();render();
}
// Voice: "دفعت الجمعية 1000" / "قبضت الجمعية 12000". Returns false when nothing matches.
function gamApply(list,type,amount,date,note){
  const open=list.filter(g=>type==='gam'?g.paid.length<g.months&&g.amount===amount:!g.got&&pot(g)===amount);
  const g=open.find(x=>overdue(x))||open[0];
  if(!g)return false;
  if(type==='gam')g.paid.push({amount,date,cash:true,note});else g.got={date,cash:true,note};
  return true;
}
