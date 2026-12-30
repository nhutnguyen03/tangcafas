(()=>{
 // Màn hình chờ khi mở app
 const s=document.createElement('div');
 s.id='splash';
 s.innerHTML=`<style>
  #splash{position:fixed;inset:0;z-index:200;background:linear-gradient(160deg,#fffdf6,#d9eefc 55%,#a9d8fa);color:#1e3348;display:flex;flex-direction:column;
   align-items:center;justify-content:center;gap:18px;font:bold 22px Arial,sans-serif;transition:opacity .35s}
  #splash img{width:128px;height:128px;border-radius:30px}
  #splash i{width:150px;height:8px;border-radius:9px;background:rgba(28,111,176,.18);overflow:hidden}
  #splash i::after{content:'';display:block;height:100%;background:#1c6fb0;animation:load 1.2s ease forwards}
  @keyframes load{from{width:0}to{width:100%}}
 </style><img src="icon-192.png" alt=""><span>Tăng Ca Chính Thức</span><i></i>`;
 document.body.prepend(s);
 setTimeout(()=>{s.style.opacity=0;setTimeout(()=>s.remove(),350);},1300);

 const t=document.querySelector('meta[name=theme-color]');
 if(t)t.content='#fbf8f0';

 // Bỏ phần "Chi tiết trong tháng"
 document.addEventListener('DOMContentLoaded',()=>{
  const list=document.getElementById('list');
  list.previousElementSibling.style.display='none';
  list.style.display='none';
 });

 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
})();
