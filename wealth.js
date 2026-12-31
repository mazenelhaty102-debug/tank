'use strict';
// My wealth: everything owned and owed, not only this month's cash.
const KINDS=[['عقار / شقة / أرض','Property','#e07a9a',false],['عربية / موتوسيكل','Vehicle','#f07a45',false],['حساب بنك / محفظة','Bank / wallet','#39c0c8',true],['دهب مشغولات','Gold jewellery','#d99a2b',true],['أسهم / صناديق','Shares / funds','#b6c94a',true],['مشروع / شراكة','Business share','#c98d5a',false],['موبايل / أجهزة','Electronics','#a9b4c8',false],['حاجة تانية','Something else','#6b7894',false]];
const WEALTH_T={ar:{netWorth:'صافي ثروتي',owned:'اللي أملكه',owedByMe:'اللي عليّا',liquid:'تقدر توصله بسرعة',locked:'مربوط (محتاج وقت)',liquidNote:'السريع: سيولة، بنك، دهب، دولار، أسهم. المربوط: شهادات، عقار، عربية، سلف عند الناس',trend:'ثروتك شهر بشهر',trendSoon:'أول شهر متسجل. من الشهر الجاي هتشوف ثروتك بتزيد ولا بتقل',things:'حاجتي',addThing:'+ ضيف حاجة أملكها',thingName:'اسمها',kind:'نوعها',valueNow:'قيمتها النهارده',paidFor:'دفعت فيها كام (اختياري)',how:'جبتها إزاي',had:'عندي من قبل',boughtNow:'اشتريتها دلوقتي من السيولة',updateValue:'حدّث القيمة',sold:'بعتها',soldFor:'بعتها بكام',gain:'مكسب',loss:'خسارة',debts:'ديون عليّا',addDebt:'+ ضيف دين أو قسط',debtName:'لمين / إيه',debtAmount:'الباقي عليك',debtSrc:'الفلوس دي',oldDebt:'دين قديم أو قسط على حاجة',gotCash:'استلفتها ودخلت السيولة دلوقتي',payDebt:'دفعت كام؟',paidDebt:'دفعت',debtPay:'سداد دين',borrowed:'استلفت',debtHint:'سجّل القسط هنا بس، ماتسجلوش تاني كمصروف',invest:'دهب ودولار وشهادات',cashLayer:'سيولة',cashShort:'السيولة بالسالب بـ',badThing:'اكتب الاسم وقيمة أكبر من صفر',monthFlow:'ده الشهر بس: الدخل ناقص المصاريف وسداد الديون. أملاكك كلها في "أملاكي"',save2:'سجّل',soldList:'اتباعت',unsell:'تراجع عن البيع',hide:'اخفيه'},
en:{netWorth:'My net worth',owned:'What I own',owedByMe:'What I owe',liquid:'Easy to reach',locked:'Tied up (takes time)',liquidNote:'Easy: cash, bank, gold, dollars, shares. Tied up: certificates, property, vehicle, money you lent',trend:'Your wealth month by month',trendSoon:'First month recorded. From next month you will see if your wealth goes up or down',things:'My things',addThing:'+ Add something I own',thingName:'Name',kind:'Type',valueNow:'What it is worth today',paidFor:'What I paid for it (optional)',how:'How did you get it',had:'I already had it',boughtNow:'Bought now from my cash',updateValue:'Update value',sold:'I sold it',soldFor:'Sold for',gain:'Gain',loss:'Loss',debts:'What I owe',addDebt:'+ Add a debt or installment',debtName:'To whom / for what',debtAmount:'What you still owe',debtSrc:'This money',oldDebt:'Old debt, or installments on something',gotCash:'Borrowed now, it went into my cash',payDebt:'How much did you pay?',paidDebt:'Paid',debtPay:'Debt payment',borrowed:'Borrowed',debtHint:'Record the installment here only, not again as an expense',invest:'Gold, dollars, certificates',cashLayer:'Cash',cashShort:'Cash is below zero by',badThing:'Enter a name and a value above zero',monthFlow:'This month only: income minus spending and debt payments. Everything you own is under Assets',save2:'Save',soldList:'Sold',unsell:'Undo sale',hide:'Hide'}};
let form='',openAsset=-1;
const things=()=>S.things.filter(x=>!x.sold);
const thingsValue=()=>things().reduce((s,x)=>s+x.value,0);
const debtLeft=()=>S.debts.reduce((s,l)=>s+owed(l),0)+gamOwed();
const net=()=>Math.round((cash()+assetsValue()-debtLeft())*100)/100;
const debtPaid=m=>S.debts.reduce((s,l)=>s+sum(l.paid.filter(p=>p.date.startsWith(m))),0);
const wealthCash=()=>S.things.reduce((s,x)=>s-(x.cash?x.cost:0)+(x.sold?x.sold.amount:0),0)+S.debts.reduce((s,l)=>s+(l.cash?l.amount:0)-sum(l.paid),0);
function wealthFlows(){
  const out=[];
  S.things.forEach(x=>{if(x.cash)out.push({date:x.date,in:0,out:x.cost,key:'thing:'+x.id,label:t('buy')+' · '+x.name,note:x.note});if(x.sold)out.push({date:x.sold.date,in:x.sold.amount,out:0,key:'sold:'+x.id,label:t('sell')+' · '+x.name,note:x.sold.note})});
  S.debts.forEach(l=>{if(l.cash)out.push({date:l.date,in:l.amount,out:0,key:'debt:'+l.id,label:t('borrowed')+' · '+l.name,note:l.note});l.paid.forEach((p,i)=>out.push({date:p.date,in:0,out:p.amount,key:'dpay:'+l.id+':'+i,label:t('debtPay')+' · '+l.name,note:p.note}))});
  return out;
}
function wealthNote(kind,id,i){
  if(kind==='thing')return S.things.find(x=>x.id===id);
  if(kind==='sold')return S.things.find(x=>x.id===id)?.sold;
  const l=S.debts.find(x=>x.id===id);return kind==='debt'?l:l&&l.paid[i];
}
function wealthClean(o,d){
  const date=v=>/^\d{4}-\d\d-\d\d$/.test(v)?v:'1970-01-01';
  o.things=(Array.isArray(d.things)?d.things:[]).map(x=>({id:num(x.id),name:String(x.name||''),kind:KINDS[x.kind]?Number(x.kind):7,value:num(x.value),cost:num(x.cost),date:date(x.date),cash:!!x.cash,note:String(x.note||''),sold:x.sold?{amount:num(x.sold.amount),date:date(x.sold.date),note:String(x.sold.note||'')}:null}));
  o.debts=(Array.isArray(d.debts)?d.debts:[]).map(l=>({id:num(l.id),name:String(l.name||''),amount:num(l.amount),date:date(l.date),cash:!!l.cash,hidden:!!l.hidden,note:String(l.note||''),paid:(Array.isArray(l.paid)?l.paid:[]).map(p=>({amount:num(p.amount),date:date(p.date),note:String(p.note||'')}))}));
  Object.entries(d.history||{}).forEach(([m,v])=>{if(/^\d{4}-\d\d$/.test(m)&&Number.isFinite(v))o.history[m]=v});
}
function layers(){
  const c=cash();
  const l=[{n:t('cashLayer'),v:Math.max(0,c),c:'#2f9be0',q:true}];
  [['#e8b93c',true],['#f2d27a',true],['#4fbf7b',true],['#8b7cf0',false],['#93a0b8',false],['#6b7894',false]].forEach(([col,q],i)=>l.push({n:nm(ASSETS[i]),v:qty(i)*S.price[i]+(i===4?lent():0),c:col,q}));
  KINDS.forEach((k,i)=>l.push({n:nm(k),v:things().filter(x=>x.kind===i).reduce((s,x)=>s+x.value,0),c:k[2],q:k[3]}));
  l.push({n:t('gamLayer'),v:gamMine(),c:'#ff9ecb',q:false});
  return l.filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
}
const field2=(name,label,extra='')=>`<label>${label}<input name="${name}" ${extra}></label>`;
const money='type="text" inputmode="decimal"';
const button=(w,id,label,cls='s')=>`<button type="button" class="${cls}" data-w="${w}" data-id="${id}">${label}</button>`;
const inline=(kind,id,label,value='')=>`<form data-form="${kind}" data-id="${id}" class="row" novalidate><input name="v" ${money} value="${value}" placeholder="${label}" aria-label="${label}" style="min-width:0;flex:1"><button>${t('save')}</button></form><div role="alert"></div>`;
function thingCard(x){
  const diff=x.cost?x.value-x.cost:0,key=a=>a+':'+x.id;
  return `<div class="item"><div class="row"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${KINDS[x.kind][2]}"></i> ${esc(x.name)}</span><b>${fmt(x.value)}</b></div>
  <div class="m">${nm(KINDS[x.kind])}${diff?` · <span class="${diff>0?'good':'bad'}">${t(diff>0?'gain':'loss')} ${fmt(Math.abs(diff))}</span>`:''}</div>${noteUI(key('thing'),x.note)}
  <div class="seg" style="margin:6px 0 0">${button(key('value'),x.id,t('updateValue'))}${button(key('sell'),x.id,t('sold'))}${button('delthing',x.id,armed===x.id?t('sure'):t('del'))}</div>
  ${form===key('value')?inline('w-value',x.id,t('valueNow'),x.value):''}${form===key('sell')?inline('w-sell',x.id,t('soldFor')):''}</div>`;
}
function debtCard(l){
  const left=owed(l);
  return `<div class="item"><div class="row"><b>${esc(l.name)}</b><b class="${left>0?'bad':'good'}">${left>0?fmt(left):t('settled')}</b></div>
  <div class="bar"><i style="width:${l.amount?100*sum(l.paid)/l.amount:0}%;background:var(--ok)"></i></div>${noteUI('debt:'+l.id,l.note)}
  ${l.paid.map((p,i)=>`<div class="m">${t('paidDebt')} ${fmt(p.amount)} · ${esc(p.date)}</div>${noteUI('dpay:'+l.id+':'+i,p.note)}`).join('')}
  ${left>0?inline('w-pay',l.id,t('payDebt')):''}${left>0?button('deldebt',l.id,armed===l.id?t('sure'):t('del')):button('hidedebt',l.id,t('hide'))}</div>`;
}
function wealthView(){
  const c=cash(),ls=layers(),owned=ls.reduce((s,x)=>s+x.v,0),debt=debtLeft(),n=net(),easy=Math.max(0,ls.filter(x=>x.q).reduce((s,x)=>s+x.v,Math.min(0,c)));
  let y=190;
  const fill=ls.map(x=>{const h=180*x.v/owned;y-=h;return `<rect x="42" width="116" y="${y}" height="${h}" fill="${x.c}"/>`}).join('');
  const hist={...S.history,[month()]:n},ms=Object.keys(hist).sort().slice(-12),top=Math.max(1,...ms.map(m=>Math.abs(hist[m])));
  const has=ASSETS.map((_,i)=>i).filter(shown);
  return `<div class="card"><svg viewBox="0 0 200 200" role="img" aria-label="${t('netWorth')}">${fill}<path d="M40 8V192H160V8" fill="none" stroke="#eef2f8" stroke-width="3"/></svg>
  <div style="text-align:center"><div class="m">${t('netWorth')}</div><div class="big ${n<0?'bad':''}"><bdi>${fmt(n)}</bdi></div>${gold(n)}</div>
  ${ls.map(x=>`<div class="item row"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${x.c}"></i> ${x.n}</span><span><b>${fmt(x.v)}</b> <span class="m">${Math.round(100*x.v/owned)}%</span></span></div>`).join('')}
  ${c<0?`<div class="bad">${t('cashShort')} ${fmt(-c)}</div>`:''}
  <div class="item row"><span>${t('owned')}</span><b class="good">${fmt(owned+Math.min(0,c))}</b></div><div class="row"><span>${t('owedByMe')}</span><b class="bad">${fmt(debt)}</b></div></div>
  ${owned?`<div class="card"><div class="grid"><div><div class="m">${t('liquid')}</div><div class="big">${fmt(easy)}</div></div><div><div class="m">${t('locked')}</div><div class="big">${fmt(ls.filter(x=>!x.q).reduce((s,x)=>s+x.v,0))}</div></div></div><div class="m">${t('liquidNote')}</div></div>`:''}
  ${zakatView()}
  <div class="card"><h2>${t('trend')}</h2>${ms.map(m=>`<div class="row"><span class="m">${monthName(m)}</span><b><bdi>${fmt(hist[m])}</bdi></b></div><div class="bar"><i style="width:${100*Math.abs(hist[m])/top}%;background:var(${hist[m]<0?'--leak':'--water'})"></i></div>`).join('')}${ms.length<2?`<div class="m">${t('trendSoon')}</div>`:''}</div>
  <div class="card"><h2>${t('things')}</h2>${things().map(thingCard).join('')}${S.things.some(x=>x.sold)?`<div class="m">${t('soldList')}</div>${S.things.filter(x=>x.sold).map(x=>`<div class="item row m"><span>${esc(x.name)} · ${fmt(x.sold.amount)}</span>${button('unsell',x.id,t('unsell'))}</div>`).join('')}`:''}
  ${form==='thing'?`<form data-form="w-thing" novalidate>${field2('name',t('thingName'))}<label>${t('kind')}<select name="kind">${KINDS.map((k,i)=>`<option value="${i}">${nm(k)}</option>`).join('')}</select></label>${field2('value',t('valueNow'),money)}${field2('cost',t('paidFor'),money)}<label>${t('how')}<select name="cash"><option value="0">${t('had')}</option><option value="1">${t('boughtNow')}</option></select></label>${field2('note',t('note'))}<div role="alert"></div><button class="p">${t('save2')}</button></form>`:button('thing',0,t('addThing'),'p')}</div>
  <div class="card"><h2>${t('debts')}</h2>${S.debts.filter(l=>!l.hidden).map(debtCard).join('')}
  ${form==='debt'?`<form data-form="w-debt" novalidate>${field2('name',t('debtName'))}${field2('amount',t('debtAmount'),money)}<label>${t('debtSrc')}<select name="cash"><option value="0">${t('oldDebt')}</option><option value="1">${t('gotCash')}</option></select></label>${field2('note',t('note'))}<div class="m">${t('debtHint')}</div><div role="alert"></div><button class="p">${t('save2')}</button></form>`:button('debt',0,t('addDebt'),'p')}</div>
  ${gamAssets()}
  <div class="card"><h2>${t('invest')}</h2>${has.map(i=>`<div class="item"><div class="row"><span>${nm(ASSETS[i])}<div class="m">${t('qtyNow')}: ${fmt(qty(i))} ${ASSETS[i][2]==='g'?'g':ASSETS[i][2]==='usd'?'$':''}</div></span><span class="row"><b>${fmt(qty(i)*S.price[i])}</b>${button('asset',i,'✎')}</span></div>
  ${openAsset===i?`<form data-form="asset" data-i="${i}" novalidate>${field2('base',t('start'),`${money} value="${S.base[i]||''}"`)}${i<3?field2('price',t('unit'),`${money} value="${S.price[i]||''}"`):''}<button class="p">${t('save')}</button></form>`:''}</div>`).join('')}</div>`;
}
function wealthClick(d){
  if(!d.w)return false;
  const id=Number(d.id);
  if(d.w==='unsell'){S.things.find(x=>x.id===id).sold=null;persist()}
  else if(d.w==='hidedebt'){S.debts.find(x=>x.id===id).hidden=true;persist()}
  else if(d.w==='asset')openAsset=openAsset===id?-1:id;
  else if(d.w==='delthing'||d.w==='deldebt'){
    if(armed!==id)armed=id;
    else{const k=d.w==='delthing'?'things':'debts';S[k]=S[k].filter(x=>x.id!==id);armed=null;persist()}
  }else form=form===d.w?'':d.w;
  return true;
}
function wealthSubmit(f,kind,v){
  const fail=why=>{f.querySelector('[role=alert]')?f.querySelector('[role=alert]').textContent=why:f.nextElementSibling.textContent=why};
  const id=Number(f.dataset.id),note=String(v.note||'').trim();
  if(kind==='w-thing'){
    const value=num(v.value),name=v.name.trim();
    if(!name||!value||invalid(v.value)||invalid(v.cost))return fail(t('badThing'));
    const bought=v.cash==='1';
    S.things.push({id:newId(),name,kind:Number(v.kind),value,cost:num(v.cost)||(bought?value:0),date:today(),cash:bought,note,sold:null});
  }else if(kind==='w-debt'){
    const amount=num(v.amount),name=v.name.trim();
    if(!name||!amount)return fail(t('badThing'));
    S.debts.push({id:newId(),name,amount,date:today(),cash:v.cash==='1',note,paid:[]});
  }else if(kind==='w-pay'){
    const l=S.debts.find(x=>x.id===id),n=num(v.v);
    if(!l||!n||n>owed(l))return fail(t('badRepay'));
    l.paid.push({amount:n,date:today(),note:''});
  }else{
    const x=S.things.find(x=>x.id===id),n=num(v.v);
    if(!x||!n)return fail(t('bad'));
    if(kind==='w-value')x.value=n;else x.sold={amount:n,date:today(),note:''};
  }
  form='';persist();render();
}
