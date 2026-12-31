'use strict';
// Zakat on money, following Egypt's Dar al-Ifta: nisab is 85 g of 21k gold, rate 2.5%, after one lunar year.
const ZAK_T={ar:{zNoPrice:'اكتب سعر الوحدة في "دهب ودولار وشهادات" علشان يتحسب',zYears:'عدّى أكتر من سنة: الدفعة دي عن سنة واحدة بس',zTitle:'حاسبة الزكاة',zOpen:'احسب زكاتي',zClose:'اقفل',zPrice:'سعر جرام دهب 21 النهارده',zNisab:'النصاب (85 جرام عيار 21)',zNeed:'اكتب سعر الجرام علشان أحسب النصاب',zCount:'إيه اللي يدخل في الحساب (علّم أو شيل)',zTotal:'إجمالي اللي عليه زكاة',zDebt:'ديون تتخصم',zDebtHint:'متعبّي بكل ديونك. في علماء بيخصموا المستحق السنة دي بس، عدّل الرقم لو ماشي على الرأي ده',zNet:'الوعاء بعد خصم الديون',zDue:'الزكاة (2.5%)',zBelow:'تحت النصاب، مفيش زكاة دلوقتي',zSince:'أول يوم فلوسك وصلت فيه النصاب',zSinceAsk:'اكتب التاريخ ده علشان أقولك ميعاد الزكاة (بعد سنة هجرية)',zWhen:'ميعاد زكاتك',zNow:'الحول عدّى، الزكاة مستحقة',zPaid:'طلّعت الزكاة',zNote:'زكاة المال',zNotCounted:'بيتك وعربيتك وأجهزتك للاستعمال الشخصي مش داخلين',zJewel:'دهب الزينة مش متعلّم: جمهور العلماء مش بيوجب فيه زكاة',zBiz:'المشروع: علّمه لو قيمته بضاعة وفلوس للتجارة، مش معدات ومكان',zAsk:'ده حساب تقريبي، ولو حالتك فيها تفاصيل اسأل دار الإفتاء'},
en:{zNoPrice:'Enter its unit price under "Gold, dollars, certificates" so it is counted',zYears:'More than a year has passed: this payment covers one year only',zTitle:'Zakat calculator',zOpen:'Calculate my zakat',zClose:'Close',zPrice:'21k gold gram price today',zNisab:'Nisab (85 g of 21k)',zNeed:'Enter the gram price so I can work out the nisab',zCount:'What counts (tick or untick)',zTotal:'Total that counts',zDebt:'Debts to deduct',zDebtHint:'Filled with all your debts. Some scholars deduct only what is due this year; change it if you follow that view',zNet:'After deducting debts',zDue:'Zakat (2.5%)',zBelow:'Below the nisab, no zakat now',zSince:'The first day your money reached the nisab',zSinceAsk:'Enter that date and I will tell you when zakat is due (one lunar year later)',zWhen:'Your zakat date',zNow:'The year has passed, zakat is due',zPaid:'I paid it',zNote:'Zakat',zNotCounted:'Your home, car and devices for personal use are not counted',zJewel:'Jewellery you wear is unticked: most scholars do not require zakat on it',zBiz:'Business: tick it if its value is trade goods and money, not equipment or premises',zAsk:'This is an estimate; for detailed cases ask Dar al-Ifta'}};
let zakatOpen=false;
const LUNAR=354, NISAB=85;
const isDate=v=>/^20\d\d-\d\d-\d\d$/.test(v)&&!Number.isNaN(Date.parse(v));
function zakatClean(o,d){
  const z=d.zakat||{};
  o.zakat={since:isDate(z.since)?z.since:'',debt:Number.isFinite(z.debt)&&z.debt>=0?z.debt:null,debtAt:num(z.debtAt),on:{}};
  Object.entries(z.on||{}).forEach(([k,v])=>{o.zakat.on[k]=!!v});
}
function zakatLines(){
  const thing=k=>things().filter(x=>x.kind===k).reduce((s,x)=>s+x.value,0);
  return [['cash',t('cashLayer'),cash(),true],['bank',nm(KINDS[2]),thing(2),true],
    ...ASSETS.map((a,i)=>['a'+i,nm(a),qty(i)*S.price[i]+(i===4?lent():0),true]),
    ['gam',t('gamLayer'),gamMine(),true],['shares',nm(KINDS[4]),thing(4),true],['biz',nm(KINDS[5]),thing(5),false],['jewel',nm(KINDS[3]),thing(3),false]]
    .filter(l=>l[2]).map(([key,label,value,def])=>({key,label,value,on:S.zakat.on[key]??def}));
}
function zakat(){
  const lines=zakatLines(),total=lines.filter(l=>l.on).reduce((s,l)=>s+l.value,0),debt=S.zakat.debt!==null&&S.zakat.debtAt===debtLeft()?S.zakat.debt:debtLeft();
  const base=Math.max(0,total-debt),nisab=NISAB*S.price[1],reached=!!nisab&&base>=nisab;
  const date=S.zakat.since?shift(S.zakat.since,LUNAR):'';
  return {lines,total,debt,base,nisab,reached,due:reached?Math.round(base*2.5)/100:0,date,now:reached&&!!date&&date<=today()};
}
const zRow=(label,value,cls='')=>`<div class="row"><span>${label}</span><b class="${cls}"><bdi>${value}</bdi></b></div>`;
const zInput=(k,label,value,type='text" inputmode="decimal')=>`<label>${label}<input data-z="${k}" type="${type}" value="${value}"></label>`;
function zakatView(){
  const z=zakat();
  const reminder=z.now?`<div class="gold">${t('zNow')} · ${fmt(z.due)}</div>`:'';
  if(!zakatOpen)return `<div class="card"><h2>${t('zTitle')}</h2>${reminder}<button type="button" class="p" data-z="open">${t('zOpen')}</button></div>`;
  return `<div class="card"><h2>${t('zTitle')}</h2>
  ${zInput('price',t('zPrice'),S.price[1]||'')}${z.nisab?zRow(t('zNisab'),fmt(z.nisab),'gold'):`<div class="bad">${t('zNeed')}</div>`}
  <div class="m" style="margin-top:10px">${t('zCount')}</div>
  ${z.lines.map(l=>`<label class="item row" style="margin:0;color:var(--fg)"><span><input type="checkbox" data-z="on:${l.key}" ${l.on?'checked':''} style="display:inline;width:auto;margin:0;margin-inline-end:8px">${l.label}</span><b>${fmt(l.value)}</b></label>`).join('')}
  ${[0,1,2].filter(i=>qty(i)>0&&!S.price[i]).map(i=>`<div class="bad">${nm(ASSETS[i])}: ${t('zNoPrice')}</div>`).join('')}
  <div class="m">${t('zNotCounted')}. ${z.lines.some(l=>l.key==='jewel')?t('zJewel')+'. ':''}${z.lines.some(l=>l.key==='biz')?t('zBiz'):''}</div>
  <div class="item">${zRow(t('zTotal'),fmt(z.total))}</div>
  ${zInput('debt',t('zDebt'),z.debt)}<div class="m">${t('zDebtHint')}</div>
  <div class="item">${zRow(t('zNet'),fmt(z.base))}</div>
  ${z.reached?`<div style="text-align:center;margin:8px 0"><div class="m">${t('zDue')}</div><div class="big gold">${fmt(z.due)}</div></div>`:z.nisab?`<div class="good">${t('zBelow')}</div>`:''}
  ${zInput('since',t('zSince'),S.zakat.since,'date')}${z.date?zRow(t('zWhen'),dayName(z.date)+' '+z.date.slice(0,4)):`<div class="m">${t('zSinceAsk')}</div>`}
  ${z.now&&shift(z.date,LUNAR)<=today()?`<div class="bad">${t('zYears')}</div>`:''}
  ${z.now?`${reminder}<button type="button" class="p" data-z="pay">${t('zPaid')} ${fmt(z.due)}</button>`:''}
  <div class="m" style="margin-top:8px">${t('zAsk')}</div><button type="button" class="s" data-z="open">${t('zClose')}</button></div>`;
}
function zakatReminder(){
  const z=zakat();
  return z.now?`<div class="card row"><span class="gold">${t('zNow')} · ${fmt(z.due)}</span><button type="button" class="s" data-z="go">${t('zTitle')}</button></div>`:'';
}
function zakatClick(d){
  if(d.z==='open')zakatOpen=!zakatOpen;
  else if(d.z==='go'){tab='assets';zakatOpen=true}
  else if(d.z==='pay'){
    const z=zakat();if(!z.now)return true;
    S.tx.push({id:newId(),type:'expense',amount:z.due,date:today(),note:t('zNote'),cat:8,asset:0,qty:0});
    S.zakat.since=z.date;S.zakat.debt=null;persist();
  }else return false;
  return true;
}
function zakatChange(el){
  const k=el.dataset&&el.dataset.z;if(!k)return false;
  if(k.startsWith('on:'))S.zakat.on[k.slice(3)]=el.checked;
  else if(k==='since'){if(el.value&&!(isDate(el.value)&&el.value<=today()))return false;S.zakat.since=el.value}
  else if(invalid(el.value)){alert(t('bad'));return true}
  else if(k==='price')S.price[1]=num(el.value);
  else{S.zakat.debt=latin(el.value)===''?null:num(el.value);S.zakat.debtAt=debtLeft()}
  persist();return true;
}
