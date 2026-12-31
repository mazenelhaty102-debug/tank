'use strict';
const NUM={'واحد':1,'اتنين':2,'اثنين':2,'تلاته':3,'ثلاثه':3,'تلت':3,'اربعه':4,'خمسه':5,'سته':6,'سبعه':7,'تمانيه':8,'ثمانيه':8,'تسعه':9,'عشره':10,'حداشر':11,'اتناشر':12,'تلتاشر':13,'اربعتاشر':14,'خمستاشر':15,'ستاشر':16,'سبعتاشر':17,'تمنتاشر':18,'تسعتاشر':19,
'عشرين':20,'تلاتين':30,'ثلاثين':30,'اربعين':40,'خمسين':50,'ستين':60,'سبعين':70,'تمانين':80,'ثمانين':80,'تسعين':90,
'ميه':100,'مايه':100,'مئه':100,'مائه':100,'ميت':100,'ميتين':200,'تلتميه':300,'ربعميه':400,'خمسميه':500,'ستميه':600,'سبعميه':700,'تمنميه':800,'تسعميه':900,'تلتميت':300,'ربعميت':400,'خمسميت':500,'ستميت':600,'سبعميت':700,'تمنميت':800,'تسعميت':900,'مليون':1000000,million:1000000,'الف':1000,'الفين':2000,'تلاف':1000,'الاف':1000,
one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,hundred:100,thousand:1000};
// every way dictation spells the hundreds: مئتين, تلتمية, ثلاثمائة, خمسميت ...
const STEMS={'تلت':3,'تلات':3,'ثلاث':3,'ثلث':3,'ربع':4,'اربع':4,'خمس':5,'ست':6,'سبع':7,'تمن':8,'تمان':8,'ثمن':8,'ثمان':8,'تسع':9};
const HUNDRED=['ميه','مايه','مئه','مائه','ميت','مئت'];
for(const k in STEMS)for(const h of HUNDRED)NUM[k+h]=STEMS[k]*100;
for(const k of ['ميتين','مئتين','مائتين','ميتان','مئتان','مائتان'])NUM[k]=200;
NUM['جنيهين']=2;
['عشرون','ثلاثون','اربعون','خمسون','ستون','سبعون','ثمانون','تسعون'].forEach((w,i)=>NUM[w]=(i+2)*10);
const CAT_WORDS=[
  'اكل|فطار|افطار|فطور|غدا|غداء|عشا|سحور|شاي|نسكافيه|عصير|كشري|فول|طعميه|فلافل|سندوتش|ساندوتش|شاورما|بيتزا|برجر|كريب|فطير|حلويات|حلو|ايس كريم|شيبسي|عيش|لبن|جبنه|بيض|رز|زيت|سكر|بقاله|ماركت|ميه معدنيه|ازازه ميه|ميه ب(?!س)|tea|juice|pizza|burger|sandwich|water|قهوه|مطعم|دليفري|طلبات|سوبر|خضار|فاكهه|لحمه|فراخ|food|lunch|dinner|breakfast|coffee|restaurant|delivery|grocer|snack',
  'رصيد|كارت شحن|باقه|فودافون|اورانج|اتصالات|انبوبه|بواب|ايجار|كهربا|مياه|ميه الشرب|غاز|نت|انترنت|موبايل|شحن|فاتوره|صيانه|rent|electric|water bill|gas bill|internet|phone|bill',
  'مواصلات|اوبر|تاكسي|مترو|بنزين|اتوبيس|ميكروباص|توكتوك|كريم|ركنه|سواق|باص|ديدي|اندرايف|قطر|قطار|كارته|زيت العربيه|غسيل العربيه|سولار|didi|indrive|train|transport|uber|taxi|metro|fuel|petrol|bus|parking',
  'كشف|علاج|اشعه|عياده|نظاره|سنان|دكتور|دوا|صيدليه|مستشفي|تحليل|doctor|medicine|pharmacy|hospital',
  'مدرسه|كورس|جامعه|درس|كتب|كتاب|school|course|university|book|tuition',
  'تيشيرت|جاكيت|كوتشي|شبشب|عبايه|طرحه|شنطه|لبس|هدوم|جزمه|قميص|بنطلون|فستان|clothes|shoes|shirt|dress',
  'ملاهي|بلايستيشن|شيشه|مصيف|رحله|خروج|سينما|كافيه|فسحه|ماتش|outing|cinema|movie|cafe|netflix',
  'قسط|اقساط|دين|installment|loan payment|debt',
  'هديه|صدقه|زكاه|تبرع|عيديه|gift|charity|donat'];
const norm=s=>s.toLowerCase().replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
  .replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/٫/g,'.');
const has=(seg,list)=>new RegExp('(^|\\s)(و|ف)?(ب|ل|لل|ال|بال|وال|علي ال|ع ال)?('+list+')','i').test(seg);
const VERB='دفعت|صرفت|جبت|اشتريت|قبضت|جالي|استلمت|بعت|سلفت|اديت|i |paid|spent|bought|sold|lent|got|received';
const THOUSANDS={'تلات':3,'ثلاث':3,'اربع':4,'أربع':4,'خمس':5,'ست':6,'سبع':7,'تمن':8,'تمان':8,'تسع':9,'عشر':10,'تلت':3};
function tokens(text){
  const raw=String(text).replace(/(تلات|تلت|ثلاث|اربع|أربع|خمس|ست|سبع|تمان|تمن|تسع|عشر)[تة]?\s*(تلاف|آلاف|الاف)/g,(m,a)=>String(THOUSANDS[a]*1000))
    .replace(/(نص|ربع)\s+(ال)?[أا]لف/g,(m,a)=>a==='نص'?'500':'250').replace(/(\d|[٠-٩])[,٬](?=\d|[٠-٩])/g,'$1').replace(/[،,؛;!?؟\n]|\.(?!\d|[٠-٩])/g,' | ');
  const out=[];
  raw.split(/\s+/).filter(Boolean).forEach(w=>{const n=norm(w);const m=n.match(/^(و|ب)?(\d+(?:\.\d+)?)(k?)(.*)$/);
    if(m){if(m[1])out.push({w:m[1],n:m[1]});out.push({w:m[2],n:m[2],v:Number(m[2])*(m[3]?1000:1)});if(m[4])out.push({w:m[4],n:m[4]});return}
    let v=NUM[n],and=false;
    if(v===undefined&&/^(و|ب)/.test(n)&&NUM[n.slice(1)]!==undefined){v=NUM[n.slice(1)];and=n[0]==='و'}
    out.push({w,n,v,and})});
  // iPhone dictation writes "خمستاشر" as "خمسة 10" or "خمسة وعشر": join them back into 15
  for(let i=0;i<out.length-1;i++){
    const u=out[i];if(!(u.v>=1&&u.v<=9&&Number.isInteger(u.v))||/[a-z]/.test(u.n))continue;
    const j=out[i+1].n==='و'?i+2:i+1;
    if(out[j]&&/^و?(10|عشر|عشره)$/.test(out[j].n))out.splice(i,j-i+1,{w:String(10+u.v),n:String(10+u.v),v:10+u.v,and:u.and});
  }
  const bare=x=>x.n.replace(/^(و|ب)/,'');
  for(let i=0;i<out.length;i++){
    const x=out[i],prev=out[i-1],next=out[i+1];
    // "بثلاث 100" or "خمس مية" is one number: 300, 500
    const unit=Object.prototype.hasOwnProperty.call(STEMS,bare(x))&&x.n!=='وربع'?STEMS[bare(x)]:x.v>=3&&x.v<=9&&Number.isInteger(x.v)?x.v:0;
    if(unit&&next&&!next.and&&(next.n==='100'||HUNDRED.includes(next.n))&&!(out[i+2]&&out[i+2].n==='معدنيه')){out.splice(i,2,{w:String(unit*100),n:String(unit*100),v:unit*100,and:x.n[0]==='و'});continue}
    // "مية بعشرة" and "ازازة مية" are water, not a hundred
    if((x.n==='ميه'||x.n==='مايه')&&(/^(ازازه|قزازه|زجاجه|كرتونه|ازايز)$/.test(prev?prev.n:'')||(next&&(next.n==='معدنيه'||next.n==='ب'||(next.v!==undefined&&next.n[0]==='ب')))))delete x.v;
    if((x.n==='ميه'||x.n==='مايه')&&prev&&/^(ال)?فاتوره$/.test(prev.n)&&next&&next.v!==undefined)delete x.v;
    if(x.n==='بجنيه'&&!(prev&&prev.v!==undefined))x.v=1;
  }
  return out;
}
function amounts(tk){
  const found=[];
  for(let i=0;i<tk.length;i++){
    if(tk[i].v===undefined)continue;
    let total=0,cur=tk[i].v,last=cur,j=i+1;
    if(cur>=1000){total=cur;cur=0}
    for(;j<tk.length;j++){
      let k=j,and=tk[k].and;
      if(tk[k].n==='و'||tk[k].n==='and'){and=true;k++}
      const x=tk[k];if(!x)break;
      const c=/^جنيه/.test(x.n)&&tk[k+1]&&/^و(نص|ربع)$/.test(tk[k+1].n)?k+1:k,part=tk[c].n.match(/^(و)?(نص|ربع)$/);
      if(part&&(part[1]||and||c>k)){cur+=(last>=1000?last:last>=100?100:1)*(part[2]==='نص'?.5:.25);j=c+1;break}
      if(x.v===undefined)break;
      if(x.v>=1000&&!and){total=x.v>1000?(total+(cur||1))*x.v:total+(cur||1)*x.v;cur=0}
      else if(x.v===100&&!and&&cur<100){cur*=100}
      else if((last>=100&&x.v<last&&(and||/[a-z]/.test(x.n)))||(and&&last<10&&x.v>=20&&x.v<100)||(!and&&last>=20&&last<100&&x.v<10&&/[a-z]/.test(x.n))){cur+=x.v}
      else break;
      last=x.v;j=k;
    }
    const value=total+cur,next=tk[j]?tk[j].n:'',prev=tk[i-1]?tk[i-1].n:'';
    const counted=value<=10&&tk[j+1]&&/^(ب|for)$/.test(tk[j+1].n)&&tk[j+2]&&tk[j+2].v!==undefined;
    if(value<=10&&/^(كيلو|لتر|متر|علب|كرتون|ازاز|كيس|طبق|قطع)/.test(next)){i=j-1;continue}
    if(value<=10&&next==='ميه'&&tk[j+1]&&tk[j+1].n==='معدنيه'){i=j-1;continue}
    if(prev==='يوم'||/^(شهر|شهور|اشهر|يوم|ايام|month|day)/.test(next)){i=j-1;continue}
    if(counted||/^(جرام|غرام|جم$|gram)/.test(next))found.push({s:i,e:j,v:value,grams:true});
    else if(/^(دولار|dollar)/.test(next)&&tk[j+1]&&/^(ب|for|at)$/.test(tk[j+1].n))found.push({s:i,e:j,v:value,grams:true});
    else if(prev!=='عيار'&&!/^(karat|carat)/.test(next))found.push({s:i,e:j,v:value});
    i=j-1;
  }
  return found;
}
const FILLER=/^(و)?(دفعت|صرفت|جبت|اشتريت|قبضت|جالي|استلمت|اديت|بعت|حطيت|حولت|سددت|رجعت|سلفت|سلفه|استلف|استلفت|رجع|رجعلي|سدد|سددلي|مني|من|جنيه|جنيها|egp|pounds?|le|و|ب|بـ|في|علي|عليه|ال|and|then|also|on|for|at|to|a|an|the|my|i|me|from|paid|pay|spent|bought|got|sold|lent|borrowed|received|returned|repaid|back|اول|اولت|امبارح|البارح|النهارده|انهارده|yesterday|today|بعدين|وكمان|كمان|عيار|جرام|غرام|grams?|نص|ونص|ربع|وربع)$/;
function noteOf(part,name){
  const skip=name?norm(name):'';
  return part.filter(x=>x.w!=='|'&&x.v===undefined&&!FILLER.test(x.n)&&!(skip&&(x.n===skip||x.n==='و'+skip||x.n==='ل'+skip))).map(x=>x.w).join(' ');
}
function parseSpeech(text){
  const tk=tokens(text),all=amounts(tk),money=all.filter(a=>!a.grams);
  const text_=(a,b)=>tk.slice(a,b).map(x=>x.n).join(' ');
  const isBreak=i=>{const n=tk[i].n;return n==='|'||/^(and|then|also|و|بعدين|وبعدين|وكمان|كمان)$/.test(n)||(n[0]==='و'&&(tk[i].v!==undefined||has(n,VERB+'|'+CAT_WORDS.join('|'))||(tk[i+1]&&/^(رجع|استلف|سدد)/.test(tk[i+1].n))))};
  const cuts=[0];
  for(let k=1;k<money.length;k++){
    const from=money[k-1].e,to=money[k].s;let cut=-1;
    for(let i=from;i<=to&&i<tk.length;i++)if(isBreak(i))cut=i;
    if(cut<0){const catFirst=has(text_(cuts[k-1],money[k-1].s),CAT_WORDS.join('|'));cut=catFirst?from:to}
    cuts.push(cut);
  }
  cuts.push(tk.length);
  let day=0;
  return money.map((a,k)=>{
    const s=cuts[k],e=cuts[k+1],seg=text_(s,e).replace(/\|/g,' ').trim();
    const note='';
    if(has(seg,'(اول|اولت) (امبارح|البارح)|day before yesterday'))day=2;else if(has(seg,'امبارح|البارح|yesterday'))day=1;else if(has(seg,'النهارده|انهارده|today'))day=0;
    const d={type:'expense',amount:a.v,cat:9,asset:0,qty:0,name:'',note,day};
    const g=all.find(x=>x.grams&&x.s>=s&&x.s<e);
    const asset=has(seg,'دهب|ذهب|gold')?(/(^|\D)24(\D|$)/.test(seg)?0:1):has(seg,'دولار|dollar')?2:has(seg,'شهاده|وديعه|certificate|deposit')?3:-1;
    const words=seg.split(' ');
    const after=v=>{const i=words.findIndex(w=>new RegExp('^(و)?('+v+')$').test(w));if(i<0)return'';let x=words[i+1]||'';if(x==='to')x=words[i+2]||'';return /^\d/.test(x)||NUM[x]!==undefined?'':x.replace(/^ل(?=..)/,'')};
    const before=v=>{const i=words.findIndex(w=>new RegExp('^(و)?('+v+')').test(w));return i>0?words[i-1]:''};
    const orig=n=>{const x=tk.slice(s,e).find(t=>t.n===n||t.n==='ل'+n);return (x?(x.n===n?x.w:x.w.slice(1)):n).replace(/^و(?=...)/,'')};
    if(has(seg,'جمعيه|gam.?eya|gameya')&&!has(seg,'خيريه|تبرع|تبرعت|صدقه|charity|donat|من (فلوس )?ال?جمعيه|from the gam.?eya|سلفت|سلفه|رجعلي|استلف|استلفت|اشتريت|lent|borrowed|bought')){d.type=has(seg,'قبضت|استلمت|جالي|received|got|took')?'gamgot':'gam'}
    else if(has(seg,'سددت|رجعت|i paid back|i returned|i repaid')){d.cat=7}
    else if(has(seg,'رجعلي|رجع|سددلي|سدد|paid me back|returned|paid back')){d.type='repay';d.name=orig(before('رجع|سدد|paid|returned')||after('من|from'))}
    else if(has(seg,'سلفت|سلفه ل|lent')){d.type='loan';d.name=orig(after('سلفت|سلفه|lent')||(words.find(w=>/^ل(?!ل)../.test(w))||'').slice(1))}
    else if(has(seg,'استلف مني|استلفت مني|borrowed from me')){d.type='loan';d.name=orig(before('استلف|استلفت|borrowed'))}
    else if(has(seg,'استلفت|i borrowed')){d.type='borrowed';d.name=orig(after('من|from'))}
    else if(asset>=0&&has(seg,'بعت|sold')){d.type='sell';d.asset=asset}
    else if(asset>=0&&has(seg,'اشتريت|جبت|حطيت|حولت|bought|buy|put')){d.type='buy';d.asset=asset}
    else if(has(seg,'قبضت|مرتب|راتب|دخل|جالي|استلمت|كسبت|salary|received|income|got paid|earned'))d.type='income';
    else{const c=CAT_WORDS.findIndex(w=>has(seg,w));d.cat=c<0?9:c}
    if(d.type==='buy'||d.type==='sell')d.qty=d.asset>=3?a.v:g?g.v:0;
    d.note=noteOf(tk.slice(s,e),d.name);
    return d;
  });
}
if(typeof module!=='undefined')module.exports=parseSpeech;
