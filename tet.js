(()=>{
 const flower=c=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><g fill="${c}">${[0,72,144,216,288].map(a=>`<ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="4" fill="#c2410c"/></svg>`)}`;
 const goat='<img src="de-vang.png" alt="Dê vàng Đinh Mùi 2027" width="130" style="flex:none;height:auto">';
 document.head.insertAdjacentHTML('beforeend',`<style>
 html[data-tet]{--ink:#4a1410;--paper:#fff3df;--accent:#b3201f;--accent2:#e3a72f}
 html[data-tet] body::before{background:rgba(196,30,30,.22)}
 html[data-tet] body::after{background:rgba(242,193,78,.4)}
 html[data-tet] body #btnQuick{background:#b3201f;border:2px solid #f2c14e}
 html[data-tet] body #btnQuick.done{background:#8f1d1b}
 html[data-tet] body .day.hasOT{background:rgba(242,193,78,.42);border-color:#c8901c}
 #tetBanner{display:none;align-items:center;gap:12px;background:#b3201f;color:#fff3d6;border:2px solid #f2c14e;border-radius:12px;padding:10px 14px;margin-bottom:14px}
 #tetBanner b{display:block;font-size:17px;color:#ffd873}
 html[data-tet] #tetBanner{display:flex}
 .petal{display:none;position:fixed;top:-30px;z-index:30;pointer-events:none;animation:fall linear infinite}
 html[data-tet] .petal{display:block}
 @keyframes fall{to{transform:translate(50px,110vh) rotate(360deg)}}
 @media (prefers-reduced-motion:reduce){html[data-tet] .petal{display:none}}
 </style>`);
 const n=new Date(),days=Math.round((Date.UTC(2027,1,6)-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
 const title=days>0?`Còn ${days} ngày đến Tết Đinh Mùi`:'Chúc mừng năm mới Đinh Mùi 2027';
 document.querySelector('header').insertAdjacentHTML('afterend',
  `<div id="tetBanner">${goat}<div><b>${title}</b>Vạn sự như ý, an khang thịnh vượng</div></div>`);
 for(let i=0;i<10;i++){
  const p=document.createElement('img');p.className='petal';p.alt='';
  p.src=flower(i%3?'#f7c21a':'#f28ba8'); // mai vàng và đào hồng
  p.style.cssText=`left:${i*10+Math.random()*6}%;width:${12+Math.random()*12}px;animation-duration:${8+Math.random()*7}s;animation-delay:-${Math.random()*12}s`;
  document.body.append(p);
 }
 let on=true;
 try{on=localStorage.getItem('tangca-tet')!=='0';}catch(e){}
 function apply(){
  document.documentElement.toggleAttribute('data-tet',on);
  const m=document.querySelector('meta[name=theme-color]');
  if(m)m.content=on?'#fff3df':'#fbf8f0';
 }
 const set=document.querySelector('#tab-set .set');
 if(set){
  set.insertAdjacentHTML('afterbegin','<label style="display:flex;justify-content:space-between;align-items:center">Giao diện Tết Đinh Mùi<input type="checkbox" id="tetOn" style="width:26px;height:26px;margin:0"></label>');
  const box=document.getElementById('tetOn');box.checked=on;
  box.onchange=()=>{on=box.checked;try{localStorage.setItem('tangca-tet',on?'1':'0');}catch(e){}apply();};
 }
 apply();
})();
