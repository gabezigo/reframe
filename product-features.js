(()=>{"use strict";
 const header=document.querySelector("body>header"),nav=document.querySelector(".rf-product-nav");
 const headerSize=()=>{if(header&&nav){const h=header.getBoundingClientRect().height;nav.style.top=h+"px";nav.style.setProperty("--feature-header-height",h+"px")}};
 headerSize();if(header&&typeof ResizeObserver!=="undefined")new ResizeObserver(headerSize).observe(header);
 const active=nav?.querySelector('[aria-current="page"]');if(active&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=Math.max(0,active.offsetLeft-nav.clientWidth/2+active.offsetWidth/2);
 const frames=[...document.querySelectorAll("[data-rf-feature-view]")];
 function size(p){let f=p.querySelector("iframe"),w=p.clientWidth,h=p.clientHeight;if(!f||!w||!h)return;const focused=p.dataset.focus==="true"||w<650;const virtual=focused?(w<450?700:w<750?850:1080):1280;const scale=w/virtual;f.style.width=virtual+"px";f.style.height=Math.ceil(h/scale+80)+"px";f.style.transform="scale("+scale+")";}
 function apply(p){const f=p.querySelector("iframe");if(!f)return;size(p);try{const d=f.contentDocument,win=f.contentWindow;if(!d?.head||d.URL==="about:blank"||typeof win.fGo!=="function")return;
 const focused=p.dataset.focus==="true"||p.clientWidth<650;
 let style=d.getElementById("rf-feature-embed");if(!style){style=d.createElement("style");style.id="rf-feature-embed";d.head.append(style)}
 style.textContent=(focused?".rf-acc,.shell>.sidebar{display:none!important}.shell{display:block!important;width:100%!important;height:100dvh!important}#workspace.canvas{width:100%!important;height:100%!important;min-width:0!important;max-width:none!important;padding:0!important;margin:0!important}":"")+
 ".rf-agent-float,.y-sheet,.y-inbox{display:none!important}html,body{overflow:hidden!important}";
 const signature=p.dataset.rfFeatureView+":"+p.dataset.session+":"+(focused?"focus":"full");
 if(p.dataset.loaded!==signature){win.fGo(p.dataset.rfFeatureView,p.dataset.session);if(p.dataset.action){d.querySelector(p.dataset.action)?.click()}p.dataset.loaded=signature}
 }catch(e){console.warn("ReFrame preview unavailable",e)}}
 for(const p of frames){const f=p.querySelector("iframe");f?.addEventListener("load",()=>{delete p.dataset.loaded;apply(p)});apply(p)}
 if(typeof ResizeObserver!=="undefined"){let observer=new ResizeObserver(entries=>entries.forEach(({target})=>apply(target)));frames.forEach(p=>observer.observe(p))}else window.addEventListener("resize",()=>frames.forEach(apply))
})();