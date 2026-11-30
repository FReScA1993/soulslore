'use strict';
const youtube=id=>`https://www.youtube.com/watch?v=${id}`;
const search=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const worlds=[
 {id:'dark-souls',name:'Dark Souls',ar:'دارك سولز',tag:'01 · عصر النار',desc:'النار الأولى، اللوردات، لعنة الموتى الأحياء، ودورات النور والظلام.',entries:[
 {id:'ds-road',title:'الطريق إلى دارك سولز 3',meta:'بلايليست • تاريخ العالم',url:'https://www.youtube.com/playlist?list=PLG3l8ehT1wg2DdCcOpOU4_5wmo9tvX5jT',q:'الطريق إلى دارك سولز 3 لور عربي',note:'رابط القائمة السابق؛ مدة الحلقات غير مؤكدة.'},
 {id:'ds-trilogy',title:'قصة ثلاثية دارك سولز بالكامل',meta:'عبديع • الأجزاء الثلاثة والنهايات',url:youtube('g_vzSnHc_rM'),q:'عبديع شرح قصة ثلاثية دارك سولز بالكامل'}]},
 {id:'demons-souls',name:"Demon’s Souls",ar:'ديمون سولز',tag:'02 · مملكة الضباب',desc:'مملكة بوليتاريا، فنون الأرواح، الضباب الغامض والكائن القديم.',entries:[{id:'demons',title:'شرح قصة ديمون سولز',meta:'عبديع • القصة واللور',url:youtube('PAHxplcXnG4'),q:'عبديع شرح قصة ديمون سولز',note:'الرابط من وصف فيديو آخر للقناة؛ التشغيل غير متحقق.'}]},
 {id:'sekiro',name:'Sekiro',ar:'سيكيرو',tag:'03 · لعنة الخلود',desc:'مملكة أشينا، الدم الإلهي، وثمن الخلود.',entries:[{id:'sekiro',title:'شرح قصة سيكيرو',meta:'عبديع • القصة والنهايات',url:youtube('In5LSvALRW4'),q:'عبديع شرح قصة سيكيرو'}]},
 {id:'bloodborne',name:'Bloodborne',ar:'بلودبورن',tag:'04 · ليلة الصيد',desc:'يارنام، أسرار الدم والأحلام، والكيانات الكونية العظيمة.',entries:[{id:'bloodborne',title:'ريميك لشرح قصة بلودبورن',meta:'عبديع • القصة واللور',url:youtube('t7JCPvuFF8g'),q:'عبديع ريميك لشرح قصة بلودبورن'}]},
 {id:'elden-ring',name:'Elden Ring',ar:'إلدن رينج',tag:'05 · عصر الشجرة الذهبية',desc:'الأراضي الوسطى، الآلهة الخارجية، أنصاف الآلهة، وعالم الظلال.',entries:[
 {id:'elden',title:'شرح قصة إلدن رينج',meta:'عبديع • العالم والشخصيات واللور',url:youtube('qYsGYlPeOo0'),q:'عبديع شرح قصة ايلدن رينج'},
 {id:'elden-extra',title:'قصة إلدن رينج بالتفصيل',meta:'نظرة جيلين • شرح إضافي',url:youtube('TyZJp7p1U24'),q:'نظرة جيلين قصة إلدن رينج شرح عربي',note:'رابط من القائمة السابقة؛ لم يُتحقق من توفره.'},
 {id:'elden-dlc',title:'Shadow of the Erdtree',meta:'عبديع • شرح قصة الإضافة',url:youtube('MPuh0mlQ3so'),q:'عبديع شرح قصة اضافة الدن رينج Shadow of the Erdtree'}]}
];
const entries=worlds.flatMap(w=>w.entries);const ids=new Set(entries.map(e=>e.id));
const $=id=>document.getElementById(id);const key='soulslore-v1';
let state={done:[],favorites:[]}, filter='all', timer;
const clean=s=>({done:[...new Set(Array.isArray(s?.done)?s.done.filter(x=>ids.has(x)):[])],favorites:[...new Set(Array.isArray(s?.favorites)?s.favorites.filter(x=>ids.has(x)):[])]});
try{state=clean(JSON.parse(localStorage.getItem(key)||'{}'));}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state));return true;}catch{toast('تعذر حفظ التقدم على الجهاز');return false;}}
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2300);}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function normalize(s){return s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/[\u064B-\u065F]/g,'').trim();}
function toggle(type,id){const a=state[type];state[type]=a.includes(id)?a.filter(x=>x!==id):[...a,id];const ok=save();render();if(ok)toast(type==='done'?(state.done.includes(id)?'تم تسجيل المشاهدة':'تم إلغاء المشاهدة'):(state.favorites.includes(id)?'اتضاف للمفضلة':'اتشال من المفضلة'));}
function link(text,url,cls){const a=el('a',cls,text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function render(){
 const count=state.done.length,total=entries.length;$('percent').textContent=Math.round(count/total*100)+'%';$('bar').max=total;$('bar').value=count;$('progressText').textContent=`أنهيت ${count} من ${total} محطات · ${worlds.filter(w=>w.entries.every(e=>state.done.includes(e.id))).length} من ${worlds.length} عوالم`;
 $('resume').innerHTML=(count===total?'راجع الرحلة':count?'كمّل الرحلة':'ابدأ الرحلة')+' <span>←</span>';
 const q=normalize($('search').value), root=$('worlds');root.replaceChildren();let shown=0;
 for(const w of worlds){const selected=w.entries.filter(e=>{const matches=!q||normalize([w.name,w.ar,w.desc,e.title,e.meta].join(' ')).includes(q);return matches&&(filter==='all'||(filter==='todo'&&!state.done.includes(e.id))||(filter==='done'&&state.done.includes(e.id))||(filter==='favorite'&&state.favorites.includes(e.id)));});if(!selected.length)continue;shown+=selected.length;
 const card=el('article','world');card.id='world-'+w.id;const cover=el('div','world-cover');cover.style.backgroundImage=`url('assets/${w.id}.webp')`;const title=el('div','world-title');title.append(el('small','',w.tag),el('h3','',w.name),el('p','',w.ar));cover.append(title,el('span','world-count',`${w.entries.filter(e=>state.done.includes(e.id)).length} / ${w.entries.length}`));card.append(cover,el('p','world-desc',w.desc));
 for(const e of selected){const done=state.done.includes(e.id),fav=state.favorites.includes(e.id);const row=el('div','entry'+(done?' done':''));row.id='entry-'+e.id;
 const c=el('button','check',done?'✓':'○');c.type='button';c.setAttribute('aria-pressed',String(done));c.setAttribute('aria-label',(done?'إلغاء مشاهدة ':'تمت مشاهدة ')+e.title);c.onclick=()=>toggle('done',e.id);
 const info=el('div');info.append(el('div','entry-title',`${entries.indexOf(e)+1}. ${e.title}`),el('small','entry-meta',e.meta));if(e.note)info.append(el('small','entry-meta',e.note));info.append(link('▶ شاهد على يوتيوب',e.url,'watch'),link('بحث بديل',search(e.q),'backup'));
 const f=el('button','fav',fav?'★':'☆');f.type='button';f.setAttribute('aria-label',(fav?'إزالة من المفضلة ':'إضافة للمفضلة ')+e.title);f.setAttribute('aria-pressed',String(fav));f.onclick=()=>toggle('favorites',e.id);row.append(c,info,f);card.append(row);}
 root.append(card);}
 $('empty').hidden=shown!==0;
 document.querySelectorAll('[data-filter]').forEach(b=>{const on=b.dataset.filter===filter;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
}
function goJourney(f='all'){filter=f;$('search').value='';render();$('journey').scrollIntoView({behavior:'smooth'});setNav(f==='favorite'?'favorites':'journey');}
function setNav(which){document.querySelectorAll('.bottom a,.bottom button').forEach(x=>x.classList.remove('active'));const target=which==='favorites'?$('favoritesNav'):document.querySelector(`.bottom a[href="#${which}"]`);target?.classList.add('active');}
$('search').addEventListener('input',render);document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render();});
$('resume').onclick=()=>{filter='all';$('search').value='';render();const next=entries.find(e=>!state.done.includes(e.id));(next?$('entry-'+next.id):$('journey')).scrollIntoView({behavior:'smooth',block:'center'});setNav('journey');};
$('favoritesNav').onclick=()=>goJourney('favorite');document.querySelectorAll('.navlink').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(a.hash==='#journey')goJourney();else{$('home').scrollIntoView({behavior:'smooth'});setNav('home');}}));
const dialog=$('dialog');function modal(title,body){$('dialogTitle').textContent=title;$('dialogBody').replaceChildren();body($('dialogBody'));if(!dialog.open)dialog.showModal();}
$('closeDialog').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function option(parent,text,action,cls){const b=el('button',cls,text);b.type='button';b.onclick=action;parent.append(b);}
function install(){modal('ثبّت SoulsLore',p=>{if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){p.append(el('p','','التطبيق يعمل الآن في وضع مستقل.'));return;}p.append(el('p','','على iPhone أو iPad: افتح رابط GitHub Pages في Safari، اضغط مشاركة، ثم إضافة إلى الشاشة الرئيسية (Add to Home Screen)، ثم إضافة. لو ظهر خيار فتح كتطبيق ويب، فعّله.'));p.append(el('p','','بعد أول فتح متصل بالإنترنت وتحميل الملفات، يمكنك تصفح القائمة والصور وحفظ التقدم دون اتصال. فيديوهات YouTube تحتاج إنترنت.'));});}
$('installNav').onclick=install;
$('settings').onclick=()=>modal('الإعدادات',p=>{p.append(el('p','','التقدم والمفضلة محفوظان على هذا الجهاز فقط. احتفظ بنسخة احتياطية لو هتغير الجهاز أو تمسح بيانات المتصفح.'));option(p,'تصدير نسخة احتياطية',()=>{const a=el('a');const u=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state},null,2)],{type:'application/json'}));a.href=u;a.download='SoulsLore-backup.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000);});option(p,'استرجاع نسخة احتياطية',()=>{$('importFile').click();});option(p,'طريقة التثبيت',install);option(p,'مسح التقدم والمفضلة',()=>{if(confirm('متأكد إنك عايز تمسح التقدم والمفضلة؟')){state={done:[],favorites:[]};save();render();dialog.close();}},'danger');});
$('importFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{const obj=JSON.parse(await file.text());if(!Array.isArray(obj.done)||!Array.isArray(obj.favorites))throw Error();if(confirm('استبدال التقدم الحالي بالنسخة الاحتياطية؟')){state=clean(obj);save();render();dialog.close();toast('تم استرجاع النسخة الاحتياطية');}}catch{toast('ملف النسخة الاحتياطية غير صالح');}finally{e.target.value='';}};
render();if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline cache unavailable',e)));}
