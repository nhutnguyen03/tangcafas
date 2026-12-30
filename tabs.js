(()=>{
 const wrap=document.querySelector('.wrap');
 document.querySelector('meta[name=viewport]').content+=',viewport-fit=cover';
 document.head.insertAdjacentHTML('beforeend',`<style>
 .wrap{padding-bottom:calc(100px + env(safe-area-inset-bottom))}
 .panel{display:none}.panel.on{display:block}
 #tabbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom));
  width:min(530px,calc(100% - 24px));display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:6px;
  background:var(--card);border:2px solid var(--ink);border-radius:999px;box-shadow:0 4px 0 var(--ink);z-index:40}
 #tabbar button{border:0;background:none;border-radius:999px;padding:8px 0;font-size:12px;font-weight:bold;color:var(--ink)}
 #tabbar button b{display:block;font-size:20px}
 #tabbar button.on{background:var(--accent);color:#fff}
 #toast{bottom:calc(100px + env(safe-area-inset-bottom))}
 #toast:not(.show){visibility:hidden}
 #money{font-size:30px;font-weight:900;color:var(--accent)}
 .set label{display:block;font-size:14px;font-weight:bold;margin-bottom:10px}
 .set input{display:block;width:100%;height:48px;margin-top:4px;padding:0 12px;border:2px solid var(--ink);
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
 let cfg={wage:0,day:150,sun:200,hol:300,night:0,dates:'01/01, 30/04, 01/05, 02/09'};
 try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)));}catch(e){}
 const fields=[['wage','Lương cơ bản 1 giờ (đồng)'],['day','Hệ số ngày thường (%)'],['sun','Hệ số Chủ nhật (%)'],
  ['hol','Hệ số ngày lễ (%)'],['night','Ca đêm cộng thêm (%)'],['dates','Ngày lễ (ngày/tháng, cách nhau dấu phẩy)']];
 set.innerHTML='<div class="card set">'+fields.map(([k,t])=>
  `<label>${t}<input data-k="${k}" ${k==='dates'?'':'type="number" min="0" inputmode="decimal"'}></label>`).join('')+'</div>';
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
 set.querySelectorAll('input[data-k]').forEach(i=>{
  i.value=cfg[i.dataset.k]||(i.dataset.k==='wage'?'':0);
  i.oninput=()=>{
   cfg[i.dataset.k]=i.dataset.k==='dates'?i.value:(parseFloat(i.value)||0);
   try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){}
   money();
  };
 });

 const bar=document.createElement('nav');bar.id='tabbar';
 bar.innerHTML=[['🗓️','Chấm công'],['📊','Thống kê'],['⚙️','Thiết lập']].map(([i,t])=>`<button><b>${i}</b>${t}</button>`).join('');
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
 render=()=>{base();money();};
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
 money();show(0);
})();
