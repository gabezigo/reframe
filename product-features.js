(()=>{"use strict";
const header=document.querySelector("body>header"),nav=document.querySelector(".rf-product-nav");
if(header&&nav){const size=()=>{const h=header.getBoundingClientRect().height;nav.style.top=h+"px";nav.style.setProperty("--feature-header-height",h+"px")};size();if(window.ResizeObserver)new ResizeObserver(size).observe(header);const active=nav.querySelector('[aria-current="page"]');if(active&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=Math.max(0,active.offsetLeft-nav.clientWidth/2+active.offsetWidth/2);}
document.querySelectorAll('.rf-feature-hero canvas, .rf-feature-cta canvas').forEach(c => {
  const x = c.getContext('2d'); if(!x) return;
  let cols=0, rows=0, gap=0, size=0, seen=true;
  function dot(i,j){
    const e=Math.max(Math.abs(i/cols-.5),Math.abs(j/rows-.5))*2;
    const r=Math.random();
    let a=r<.05*e*e?.32:r<.2*e?.17:Math.random()*.09;
    if(e<.45)a*=.5;
    x.clearRect(i*gap+size,j*gap+size,size,size);
    x.fillStyle=`rgba(${c.closest('.rf-feature-cta')?'204,255,0':'235,235,245'},${a})`;
    x.fillRect(i*gap+size,j*gap+size,size,size);
  }
  function resize(){
    const d=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;
    c.width=Math.round(w*d);c.height=Math.round(h*d);
    gap=Math.max(1,Math.round(9*d));size=Math.max(1,Math.round(3*d));
    cols=Math.ceil(c.width/gap);rows=Math.ceil(c.height/gap);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)dot(i,j);
  }
  resize();
  if(window.ResizeObserver)new ResizeObserver(resize).observe(c);
  else addEventListener('resize',resize,{passive:true});
  if(window.IntersectionObserver)new IntersectionObserver(([en])=>seen=en.isIntersecting).observe(c);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(()=>{if(!seen||document.hidden||!cols||!rows)return;for(let n=cols*rows*.02;n>0;n--)dot(Math.random()*cols|0,Math.random()*rows|0)},90);
});
})();