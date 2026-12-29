(()=>{document.querySelectorAll(".rf-newsletter-form").forEach(form=>{form.addEventListener("submit",async(e)=>{e.preventDefault();const status=form.querySelector(".rf-newsletter-status"),email=form.elements.email.value.trim(),endpoint=form.dataset.endpoint;status.hidden=false;if(!endpoint){status.textContent="Newsletter signup is not connected yet. Your email was not submitted.";return;}const button=form.querySelector("button");button.disabled=true;try{const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});if(!r.ok)throw Error("Request failed");status.textContent="You're subscribed. Thank you.";form.reset()}catch{status.textContent="Could not subscribe. Please try again."}finally{button.disabled=false}})});if(document.body.classList.contains("rf-subpage")){const nav=document.querySelector(".links"),g=nav?.querySelector(".glide");if(g){nav.querySelectorAll("a").forEach(a=>{const move=()=>{g.style.left=a.offsetLeft+"px";g.style.width=a.offsetWidth+"px";g.style.opacity=1};a.addEventListener("focus",move);a.addEventListener("mouseenter",move)});nav.addEventListener("mouseleave",()=>g.style.opacity=0)}}document.querySelectorAll("[data-sub-bill]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-sub-bill]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));document.querySelectorAll("[data-sub-plan]").forEach(p=>p.querySelector("[data-price]").textContent="$"+p.dataset[button.dataset.subBill]);document.querySelectorAll("[data-sub-bill-label]").forEach(el=>el.textContent=button.dataset.subBill==="annual"?"Per seat / month, billed annually":"Per seat / month")}))})();
;(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
// Social sharing uses the current site URL; no invented official account.
$$("[data-share]").forEach(a=>{const url=new URL("index.html",location.href).href;a.href=a.dataset.share==="x"?"https://x.com/intent/post?text="+encodeURIComponent("ReFrame — reframe how you build your software")+"&url="+encodeURIComponent(url):"https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(url)});
const docs=$(".rf-docshell");
if(docs){
 const nav=$("#docs-sidebar"),input=$("#docs-search"),browse=$("[data-doc-browse]"),searchButton=$("[data-doc-search-open]"),panels=$$("[data-doc-panel]"),toc=$("#doc-toc");
 const requested=new URLSearchParams(location.search).get("article")||"home";const selected=panels.find(p=>p.dataset.docPanel===requested)||panels[0];
 panels.forEach(p=>p.hidden=p!==selected);
 $$("[data-doc-link]",nav).forEach(a=>{if(a.dataset.docLink===selected.dataset.docPanel)a.setAttribute("aria-current","page")});
 selected.querySelectorAll("section[id]").forEach(section=>{const a=document.createElement("a");a.href="#"+section.id;a.textContent=section.querySelector("h2").textContent;toc.append(a)});
 if(selected.dataset.docPanel!=="home")document.title=selected.querySelector("h1").textContent+" — ReFrame Docs";
 const open=(v)=>{nav.dataset.open=String(v);browse?.setAttribute("aria-expanded",String(v))};
 browse?.addEventListener("click",()=>open(nav.dataset.open!=="true"));
 searchButton?.addEventListener("click",()=>{open(true);input.focus()});
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open(true);input.focus()}});
 input.addEventListener("input",()=>{const q=input.value.trim().toLowerCase(),links=$$("[data-doc-link][data-search]",nav);let n=0;links.forEach(a=>{a.hidden=!!q&&!a.dataset.search.toLowerCase().includes(q);if(!a.hidden)n++});$("#docs-no-results").hidden=n!==0;$$("h3",nav).forEach(h=>{let next=h.nextElementSibling,visible=false;while(next&&next.tagName!=="H3"){if(next.tagName==="A"&&!next.hidden)visible=true;next=next.nextElementSibling}h.hidden=!visible})});
}
const filter=$("#integration-filter");
if(filter)filter.addEventListener("change",()=>$$("[data-integration-category]").forEach(a=>a.hidden=filter.value!=="All"&&a.dataset.integrationCategory!==filter.value));
$$("[data-prepared-form]").forEach(form=>{const result=$("[data-prepared-result]",form),text=$("[data-prepared-text]",form),status=$("[data-copy-status]",form);form.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);text.textContent=form.dataset.preparedForm+" request\nName: "+data.get("name")+"\nEmail: "+data.get("email")+"\nTopic: "+data.get("topic")+"\n\n"+data.get("message");result.hidden=false;status.textContent="Prepared locally. Nothing has been sent.";result.scrollIntoView({behavior:"smooth",block:"nearest"})});$("[data-copy-prepared]",form).addEventListener("click",async()=>{try{await navigator.clipboard.writeText(text.textContent);status.textContent="Copied."}catch{const range=document.createRange();range.selectNodeContents(text);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent="Message selected. Copy it using your keyboard."}})});
const refresh=$("#refresh-status");
if(refresh){const rows=$$("[data-status-check]"),summary=$("#rf-status-summary"),time=$("#rf-status-time"),expected={"index.html":"ReFrame","app.html":"ReFrame","docs.html":"Documentation","pricing.html":"Pricing","changelog.html":"Changelog","support.html":"Support"};
 const check=async()=>{refresh.disabled=true;summary.textContent="Checking pages…";rows.forEach(r=>{const el=r.querySelector("span");el.textContent="Checking…";el.removeAttribute("data-result")});const results=await Promise.all(rows.map(async r=>{const el=r.querySelector("span"),path=r.dataset.statusCheck;try{const res=await fetch(path+"?statusCheck="+Date.now(),{cache:"no-store",signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error();const doc=new DOMParser().parseFromString(await res.text(),"text/html");if(!doc.title.toLowerCase().includes(expected[path].toLowerCase()))throw Error();el.textContent="Reachable";el.dataset.result="ok";return true}catch{el.textContent="Unreachable";el.dataset.result="error";return false}}));const count=results.filter(Boolean).length;summary.textContent=count===rows.length?"All checked pages reachable":count+" of "+rows.length+" pages reachable";time.textContent="Checked "+new Date().toLocaleTimeString();refresh.disabled=false};refresh.addEventListener("click",check);check();
}
const list=$("#community-list"),form=$("#community-form");
if(list&&form){const input=$("#community-search"),key="reframe-local-discussions";const prompts=[{title:"What makes an agent task review-ready?",category:"Questions",body:"How much context do you provide before delegating a change?",local:false},{title:"What belongs in a release approval?",category:"Workflows",body:"Which evidence helps your team decide what is ready to ship?",local:false},{title:"Which development tools would you connect first?",category:"Product feedback",body:"Share the repository, communication or issue tools that matter to your team.",local:false}];let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[]}catch{}const render=()=>{const q=input.value.trim().toLowerCase();list.replaceChildren();[...saved,...prompts].filter(x=>(x.title+" "+x.category+" "+x.body).toLowerCase().includes(q)).forEach(x=>{const item=document.createElement("article");item.className="rf-discussion";const h=document.createElement("h3"),p=document.createElement("p"),m=document.createElement("small");h.textContent=x.title;p.textContent=x.body;m.textContent=x.category+" · "+(x.local?"Saved on this browser":"Discussion prompt");item.append(h,p,m);list.append(item)});if(!list.children.length){const p=document.createElement("p");p.className="rf-discussion";p.textContent="No matching discussions.";list.append(p)}};$("#community-new").addEventListener("click",()=>{form.hidden=!form.hidden;if(!form.hidden)form.elements.title.focus()});input.addEventListener("input",render);form.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);saved.unshift({title:String(data.get("title")),body:String(data.get("body")),category:String(data.get("category")),local:true});try{localStorage.setItem(key,JSON.stringify(saved))}catch{}form.reset();form.hidden=true;input.value="";render()});render()}
})();

(()=>{const buttons=[...document.querySelectorAll("[data-release-filter]")];buttons.forEach(button=>button.addEventListener("click",()=>{const f=button.dataset.releaseFilter;buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));document.querySelectorAll("[data-release]").forEach(row=>row.hidden=f!=="all"&&row.dataset.release!==f)}));
const support=document.querySelector("#support-question");if(support){const questions=[...document.querySelectorAll(".rf-support-faq details")];const status=document.createElement("p");status.className="rf-note";status.setAttribute("role","status");support.after(status);support.addEventListener("input",()=>{const q=support.value.trim().toLowerCase();let n=0;questions.forEach(d=>{d.hidden=!!q&&!d.textContent.toLowerCase().includes(q);if(!d.hidden)n++});status.textContent=q?(n?n+" matching questions below.":"No matching questions. Try another phrase or prepare a request."):""});}
const input=document.querySelector("#docs-main-search"),results=document.querySelector("#docs-results");if(input&&results){const links=[...document.querySelectorAll("[data-doc-link][data-search]")];input.addEventListener("input",()=>{const q=input.value.trim().toLowerCase();results.replaceChildren();results.hidden=!q;if(!q)return;const found=links.filter(a=>a.dataset.search.toLowerCase().includes(q));const heading=document.createElement("h2");heading.textContent=found.length?found.length+" matching guides":"No matching guides";results.append(heading);found.forEach(a=>{const link=document.createElement("a");link.href=a.href;link.textContent=a.textContent;results.append(link)});});input.after(results);}
})();

(()=>{const previews=document.querySelectorAll(".rf-live-product:not([data-preview-focus])");if(!previews.length)return;const resize=()=>previews.forEach(p=>{const iframe=p.querySelector("iframe");if(iframe&&p.clientWidth)iframe.style.transform="scale("+p.clientWidth/1200+")"});resize();if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(resize);previews.forEach(p=>observer.observe(p))}else window.addEventListener("resize",resize);})();
;(()=> {
 const views={Build:['limits','Start with a task.','Describe the outcome and follow the agent’s proposed plan and changes.'],
 Review:['limits','Inspect the proposed changes.','See affected files, the proposed change and review context together.'],
 Fix:['quota-fix','Investigate a defect.','Follow the reported issue to the affected files and inspect the proposed patch.'],
 Test:['tests','Verify the behavior.','Review evidence and investigate checks before deciding whether to approve the change.'],
 Deploy:['production','Review the deployment.','Keep deployment preparation and approval in view.'],
 Release:['v2.8.2','Prepare the release.','Review the proposed release notes and decide what ships.']};
 const apply=preview=>{
  const frame=preview.querySelector('iframe'),view=preview.dataset.previewView,info=views[view];
  if(!frame||!info)return;
  try{
   const doc=frame.contentDocument,win=frame.contentWindow;
   if(!doc||!doc.head||doc.URL==='about:blank')return;
   if(!doc.getElementById('product-embed-style')){
    const style=doc.createElement('style');style.id='product-embed-style';
    style.textContent='.rf-acc,.shell>.sidebar{display:none!important}.shell{display:block!important;width:100%!important;height:100dvh!important}#workspace.canvas{width:100%!important;height:100%!important;min-width:0!important;padding:0!important;max-width:none!important;margin:0!important}';
    doc.head.append(style);
   }
   if(typeof win.fGo==='function')win.fGo(view,info[0]);
   else{doc.querySelector('#rail [data-view="'+view+'"]')?.click();doc.querySelector('[data-session="'+info[0]+'"]')?.click();}
  }catch(e){console.warn('Preview could not switch views',e);}
 };
 const previews=[...document.querySelectorAll('[data-preview-view]')];
 const resize=()=>previews.forEach(preview=>{
  const frame=preview.querySelector('iframe'),w=preview.clientWidth;if(!frame||!w)return;
  const virtual=w<420?680:w<730?920:1200;
  frame.style.width=virtual+'px';frame.style.height=virtual*10/16+'px';frame.style.transform='scale('+w/virtual+')';
 });
 previews.forEach(p=>{const f=p.querySelector('iframe');f?.addEventListener('load',()=>{resize();apply(p)});if(f?.contentDocument?.readyState==='complete')apply(p)});
 resize();if(previews.length&&typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(resize);previews.forEach(p=>observer.observe(p))}
 document.querySelectorAll('[data-preview-group]').forEach(group=>{
  const preview=group.querySelector('[data-preview-view]'),heading=group.querySelector('[data-preview-heading]'),description=group.querySelector('[data-preview-description]');
  group.querySelectorAll('[data-preview-tab]').forEach(button=>button.addEventListener('click',()=>{
   const view=button.dataset.previewTab;if(!views[view]||!preview)return;
   preview.dataset.previewView=view;group.querySelectorAll('[data-preview-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   if(heading)heading.textContent=views[view][1];if(description)description.textContent=views[view][2];apply(preview);
  }));
 });
})();

/* Native details semantics with reversible, measured height and independent icon motion. */
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.rf-faq details').forEach(item=>{
  const summary=item.querySelector('summary');if(!summary)return;
  const icon=document.createElement('span');icon.className='rf-faq-icon';icon.setAttribute('aria-hidden','true');summary.append(icon);
  let target=item.open,animation;
  item.dataset.expanded=String(target);
  summary.addEventListener('click',e=>{
   e.preventDefault();
   const start=item.getBoundingClientRect().height;
   if(animation){animation.cancel();animation=null}
   target=!target;item.dataset.expanded=String(target);
   if(motion.matches||!item.animate){item.open=target;item.style.height='';return}
   if(target)item.open=true;
   const end=target?item.scrollHeight:summary.offsetHeight;
   if(Math.abs(start-end)<1){item.open=target;item.style.height='';return}
   const run=item.animate([{height:start+'px'},{height:end+'px'}],{duration:340,easing:'cubic-bezier(.22,.7,.24,1)',fill:'both'});
   animation=run;
   run.onfinish=()=>{if(animation!==run)return;item.open=target;run.cancel();animation=null;item.style.height=''};
  });
 });
 // Preserve the actual stroke thickness in CSS pixels at small viewports.
 const marks=[...document.querySelectorAll('.rf-footer-wordmark')];
 const resize=()=>marks.forEach(mark=>{const outline=mark.querySelector('feMorphology'),w=mark.clientWidth;if(outline&&w)outline.setAttribute('radius',String(Math.max(.72,Math.min(4,1.0*1200/w))));});
 resize();if(window.ResizeObserver){const observer=new ResizeObserver(resize);marks.forEach(el=>observer.observe(el));}
 // Navigation is framed beside the CTA, with native disclosure and a compact two-line icon.
 document.querySelectorAll('header details').forEach(menu=>{
  const summary=menu.querySelector('summary'),label=summary?.querySelector('.rf-menu-label');
  menu.addEventListener('toggle',()=>{summary?.setAttribute('aria-label',menu.open?'Close navigation':'Open navigation');if(label)label.textContent=menu.open?'Close':'Menu'});
  menu.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>menu.open=false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;summary?.focus()}});
 });
 const home=!document.body.classList.contains('rf-subpage');
 if(!home)return;
 const frames=[...document.querySelectorAll('.stage,.product-frame')],compact=matchMedia('(max-width:1100px)');
 function fit(){
  for(const box of frames){
   const f=box.querySelector('iframe');if(!f||!box.clientWidth)continue;
   if(!compact.matches){f.style.width='';f.style.height='';f.style.transform='';}
   else{const w=box.clientWidth,virtual=Math.max(w,box.classList.contains('stage')&&w<700?400:520),scale=w/virtual;f.style.width=virtual+'px';f.style.height=box.clientHeight/scale+'px';f.style.transform='scale('+scale+')';}
   if(box.classList.contains('stage'))try{
    const d=f.contentDocument;if(!d?.head)continue;
    let style=d.getElementById('rf-compact-hero');
    if(!style){style=d.createElement('style');style.id='rf-compact-hero';d.head.append(style)}
    style.textContent=compact.matches?'.shell>.sidebar{width:48px!important;flex:0 0 48px!important}.shell>.sidebar .column{display:none!important}#workspace.canvas{min-width:0!important;flex:1!important}':'';
   }catch{}
  }
 }
 fit();compact.addEventListener('change',fit);frames.forEach(box=>box.querySelector('iframe')?.addEventListener('load',fit));
 if(window.ResizeObserver){const observer=new ResizeObserver(fit);frames.forEach(box=>observer.observe(box));}
 const row=document.querySelector('.product-tabs');
 row?.addEventListener('click',e=>{const tab=e.target.closest('.product-tab');if(tab&&compact.matches){row.scrollTo({left:tab.offsetLeft-row.offsetLeft-24,behavior:motion.matches?'auto':'smooth'});}});
})();
