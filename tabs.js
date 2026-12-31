(()=>{
 // Bộ icon đồng bộ: khung 24, nét 1.8, đầu bo tròn
 const P={cal:'M7 3v4M17 3v4M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
  chart:'M5 20v-7M12 20V4M19 20v-11',
  set:'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM8 14.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  down:'M12 4v11M7 10l5 5 5-5M5 20h14',up:'M12 15V4M7 9l5-5 5 5M5 20h14',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7'};
 const svg=n=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:middle"><path d="${P[n]}"/></svg>`;
 $('btnExport').innerHTML=svg('down')+' Sao lưu dữ liệu';
 $('btnImport').innerHTML=svg('up')+' Khôi phục dữ liệu';
 $('prevMonth').innerHTML=svg('left');
 $('nextMonth').innerHTML=svg('right');
 const wrap=document.querySelector('.wrap');
 document.querySelector('meta[name=viewport]').content+=',viewport-fit=cover';
 document.head.insertAdjacentHTML('beforeend',`<style>
 .wrap{padding-bottom:calc(100px + env(safe-area-inset-bottom))}
 .panel{display:none}.panel.on{display:block}
 #tabbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom));
  width:min(530px,calc(100% - 24px));display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:6px;
  background:var(--card);border:2px solid var(--ink);border-radius:999px;box-shadow:0 4px 0 var(--ink);z-index:40}
 #tabbar button{border:0;background:none;border-radius:999px;padding:8px 0;font-size:12px;font-weight:bold;color:var(--ink)}
 #tabbar button b{display:block;height:24px}
 #tabbar button.on{background:var(--accent);color:#fff}
 #toast{bottom:calc(100px + env(safe-area-inset-bottom))}
 #toast:not(.show){visibility:hidden}
 #money{font-size:30px;font-weight:900;color:var(--accent)}
 .set label{display:block;font-size:14px;font-weight:bold;margin-bottom:10px}
 .set input,.set select{display:block;width:100%;height:48px;margin-top:4px;padding:0 12px;border:2px solid var(--ink);
  border-radius:14px;font-size:16px;background:#fff;color:var(--ink)}
 </style>`);

 const panels=['cham','so','set'].map(id=>{
  const p=document.createElement('section');p.className='panel';p.id='tab-'+id;wrap.append(p);return p;
 });
 const [cham,so,set]=panels;
 const compare=$('chart').closest('.card');
 cham.append($('targetCard'),$('btnQuick'),$('days').closest('.card'));
 so.append(document.querySelector('.stats'));
 so.insertAdjacentHTML('beforeend','<div class="card"><b>Tiền tăng ca ước tính</b><div id="money"></div><small id="moneyNote"></small></div>');
 so.append(compare.previousElementSibling,compare);

 const KEY='tangca-thietlap';
 let cfg={wage:0,day:150,sun:200,hol:300,night:0,dates:'01/01, 30/04, 01/05, 02/09',name:'',call:'bạn'};
 try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)));}catch(e){}
 const fields=[['name','Tên của bạn'],['call','Xưng hô'],['wage','Lương cơ bản 1 giờ (đồng)'],['day','Hệ số ngày thường (%)'],['sun','Hệ số Chủ nhật (%)'],
  ['hol','Hệ số ngày lễ (%)'],['night','Ca đêm cộng thêm (%)'],['dates','Ngày lễ (ngày/tháng, cách nhau dấu phẩy)']];
 set.innerHTML='<div class="card set">'+fields.map(([k,t])=>
  k==='call'?`<label>${t}<select data-k="call">${['bạn','anh','chị','em'].map(v=>`<option>${v}</option>`).join('')}</select></label>`
   :`<label>${t}<input data-k="${k}" ${k==='dates'?'':k==='name'?'maxlength="30" placeholder="Ví dụ: Lan"':'type="number" min="0" inputmode="decimal"'}></label>`).join('')+'</div>';
 set.append(document.querySelector('.tools'));

 function money(){
  const prefix=monthKey(viewYear,viewMonth);
  const holidays=String(cfg.dates).split(',').map(s=>s.trim().split('/').map(Number).join('/'));
  let total=0,hours=0;
  records.forEach(r=>{
   if(!r.date.startsWith(prefix))return;
   const [y,m,d]=r.date.split('-').map(Number);
   let rate=holidays.includes(d+'/'+m)?cfg.hol:new Date(y,m-1,d).getDay()===0?cfg.sun:cfg.day;
   if(r.shift==='Ca đêm')rate=+rate+ +cfg.night;
   total+=r.hours*cfg.wage*rate/100;hours+=r.hours;
  });
  $('money').textContent=cfg.wage>0?Math.round(total).toLocaleString('vi-VN')+' đ':'Chưa nhập lương';
  $('moneyNote').textContent=`Tháng ${viewMonth+1}/${viewYear}, ${fmtHours(hours)} giờ. Con số chỉ để tham khảo.`;
 }
 set.querySelectorAll('[data-k]').forEach(i=>{
  i.value=cfg[i.dataset.k]||(['wage','name'].includes(i.dataset.k)?'':0);
  i.oninput=()=>{
   cfg[i.dataset.k]=['dates','name','call'].includes(i.dataset.k)?i.value:(parseFloat(i.value)||0);
   try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){}
   render();
  };
 });

 const bar=document.createElement('nav');bar.id='tabbar';
 bar.innerHTML=[[svg('cal'),'Chấm công'],[svg('chart'),'Thống kê'],[svg('set'),'Thiết lập']].map(([i,t])=>`<button><b>${i}</b>${t}</button>`).join('');
 document.body.append(bar);
 function show(n){
  panels.forEach((p,i)=>p.classList.toggle('on',i===n));
  [...bar.children].forEach((b,i)=>b.classList.toggle('on',i===n));
  $('btnToday').style.visibility=n===2?'hidden':'visible';
  scrollTo(0,0);
 }
 [...bar.children].forEach((b,i)=>b.onclick=()=>show(i));
 // Xem tháng khác ngay ở tab Thống kê
 const base=render;
 const who=()=>cfg.name.trim()?cfg.call+' '+cfg.name.trim():'';
 const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 function greet(){
  const h=new Date().getHours(),buoi=h<11?'buổi sáng':h<14?'buổi trưa':h<18?'buổi chiều':'buổi tối';
  const small=document.querySelector('header small'),w=who();
  small.textContent=w?`Chào ${buoi}, ${w}! Chúc ${w} luôn mạnh khỏe.`:'Vào tab Thiết lập để nhập tên nhé';
  if(w)for(const id of ['targetTitle','targetInfo']){const el=$(id);if(el)el.innerHTML=el.innerHTML.replace(/bạn/g,()=>esc(w));}
 }
 const say=toast;
 toast=m=>say(who()?m.replace(/\s*✓/,'')+', '+who()+' nhé':m);
 const clean=()=>['quickTitle','targetInfo'].forEach(id=>{
  const el=$(id);if(el)el.innerHTML=el.innerHTML.replace(/[✓🎉]\s*/gu,'');
 });
 render=()=>{base();clean();greet();money();};
 clean();greet();
 so.prepend($('days').closest('.card').querySelector('.monthBar').cloneNode(true));
 const nav=so.firstElementChild,title=nav.querySelector('h2');
 nav.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 const [prev,next]=nav.querySelectorAll('button');
 prev.onclick=()=>$('prevMonth').click();
 next.onclick=()=>$('nextMonth').click();
 new MutationObserver(()=>title.textContent=$('monthTitle').textContent)
  .observe($('monthTitle'),{childList:true});
 title.textContent=$('monthTitle').textContent;

 // Sửa chức năng khôi phục dữ liệu
 $('fileInput').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   const data=JSON.parse(await file.text());
   for(const r of (Array.isArray(data)?data:data.overtime||[]))
    if(r.date&&r.hours>0){await idbPut(r);records.set(r.date,r);}
   for(const t of data.targets||[])
    if(t.month&&t.hours>0){await idbPutTarget(t);targets.set(t.month,t.hours);}
   render();toast('Đã khôi phục dữ liệu ✓');
  }catch(err){toast('File sao lưu không đúng định dạng');}
  e.target.value='';
 };
 // Lời chúc khi chấm công nhanh cho hôm nay
 const wishes=[
  'Chăm chỉ hôm nay là quả ngọt ngày mai. Chúc {w} luôn nhiều sức khỏe và niềm vui!',
  'Mỗi giờ cố gắng đều đáng quý. Chúc {w} về nhà bình an và ngủ thật ngon!',
  '{W} đã làm rất tốt rồi. Chúc {w} mọi điều hanh thông, may mắn gõ cửa!',
  'Công sức bỏ ra sẽ không uổng phí. Chúc {w} thu nhập tăng đều, gia đình ấm êm!',
  'Thưởng cho {w} một tràng pháo tay. Nhớ uống nước và nghỉ ngơi cho lại sức nhé!'];
 let quick=false;
 const openQuick=$('btnQuick').onclick,save=$('btnSave').onclick;
 $('btnQuick').onclick=e=>{openQuick(e);quick=true;};
 $('days').addEventListener('click',()=>quick=false);
 function praise(hours){
  const w=who()||'bạn',text=wishes[Math.floor(Math.random()*wishes.length)]
   .replace(/{w}/g,w).replace(/{W}/g,w[0].toUpperCase()+w.slice(1));
  const box=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(20,35,55,.45)';
  box.innerHTML='<div role="dialog" style="max-width:340px;width:100%;text-align:center;background:#fbf8f0;color:#1e3348;border-radius:16px;padding:24px 20px">'+
   '<svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#1c6fb0" stroke-width="1.6" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.500-8M12 6l1 2 2 .3-1.500 1.500.4 2.200-1.900-1-1.900 1 .4-2.200L9 8.300l2-.3z"/></svg>'+
   '<h2 style="margin:10px 0 6px">Huy hiệu chăm chỉ</h2><p style="line-height:1.55;margin:0 0 18px"></p>'+
   '<button style="width:100%;height:50px;border:0;border-radius:10px;background:#1c6fb0;color:#fff;font-weight:bold;font-size:16px;font-family:inherit">Cảm ơn</button></div>';
  box.querySelector('p').textContent=`Thêm ${fmtHours(hours)} giờ tăng ca hôm nay. ${text}`;
  box.querySelector('button').onclick=()=>box.remove();
  document.body.append(box);
 }
 $('btnSave').onclick=async e=>{
  const date=selectedDate,fromQuick=quick;
  await save(e);
  if($('overlay').classList.contains('show'))return;
  quick=false;
  if(fromQuick&&date===todayKey())praise(records.get(date).hours);
 };
 // Bàn tay bấm vào nút chấm công: phần tử thật, tên hiệu ứng riêng
 document.head.insertAdjacentHTML('beforeend',`<style>
 html body #btnQuick::before,html body #btnQuick::after{content:none!important}
 html body #btnQuick{position:relative;overflow:visible}
 #tcHand{position:absolute;left:calc(84% - 20px);top:calc(70% - 3px);width:52px;height:62px;pointer-events:none;z-index:2;
  transform-origin:20px 3px;transform:rotate(-35deg);animation:tcTap 1.3s ease-in-out infinite}
 #tcRing{position:absolute;left:calc(84% - 18px);top:calc(70% - 18px);width:36px;height:36px;box-sizing:border-box;border:3px solid #fff;
  border-radius:50%;pointer-events:none;opacity:0;animation:tcRing 1.3s ease-out infinite}
 #btnQuick.done #tcHand,#btnQuick.done #tcRing{display:none}
 @keyframes tcTap{0%,100%{transform:translate(12px,14px) rotate(-35deg) scale(1.1)}45%,58%{transform:translate(0,0) rotate(-35deg) scale(.9)}}
 @keyframes tcRing{0%,44%{opacity:0;transform:scale(.2)}48%{opacity:1}90%,100%{opacity:0;transform:scale(2.2)}}
 </style>`);
 $('btnQuick').insertAdjacentHTML('beforeend','<i id="tcRing"></i><svg id="tcHand" viewBox="0 0 52 62" aria-hidden="true"><path d="M14 8a6 6 0 0 1 12 0v19c1-4 9-4 9 1 2-4 9-2 9 2 3-3 7-1 7 3v10c0 11-7 17-17 17h-6c-6 0-9-3-13-8L4 39c-3-5 3-9 7-5l3 3z" fill="#fff" stroke="#1e3348" stroke-width="2.500" stroke-linejoin="round"/></svg>');
 money();show(0);
 const tet=document.createElement('script');tet.src='tet.js';document.body.append(tet);
})();
