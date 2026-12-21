(function(){"use strict";
var D=window.STECY||{subscribers:"",videos:[]},CH="https://youtube.com/@stecymc";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
/* subscriber */
var sv=$("#subsVal");if(sv){sv.textContent=D.subscribers||"Lihat di YouTube";if(D.updated)$("#subsUp").textContent="Data per "+D.updated}
var hs=$("#heroSubs");if(hs)hs.textContent=D.subscribers||"YouTube";
/* video */
var vg=$("#vids");
function vid(u){var m=String(u||"").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m&&m[1]}
if(vg){(D.videos||[]).forEach(function(v){var id=vid(v.url);if(!id)return;
var a=el("div","card vid"),th=el("div","th"),im=el("img");
im.src="https://img.youtube.com/vi/"+id+"/hqdefault.jpg";im.alt="Thumbnail "+v.title;im.loading="lazy";th.appendChild(im);
var pb=el("button","play");pb.type="button";pb.setAttribute("aria-label","Putar video: "+v.title);
pb.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
pb.addEventListener("click",function(){var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0";f.title=v.title;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;th.textContent="";th.appendChild(f)});
th.appendChild(pb);
var t=el("div","t");t.appendChild(el("h3",null,v.title));t.appendChild(el("small",null,[v.date,v.views].filter(Boolean).join(" — ")));
var ly=el("div");var l=el("a",null,"Buka di YouTube");l.href="https://www.youtube.com/watch?v="+id;l.target="_blank";l.rel="noopener noreferrer";ly.appendChild(l);t.appendChild(ly);
a.appendChild(th);a.appendChild(t);vg.appendChild(a)})}
/* nav aktif */
var secs=$$("main section[id]"),lk=$$(".links a");
if("IntersectionObserver"in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)lk.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});secs.forEach(function(s){io.observe(s)});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{threshold:.08});$$(".rv").forEach(function(x){ro.observe(x)})}
else $$(".rv").forEach(function(x){x.classList.add("in")});
/* berita -> dialog */
var dl=$("#dlg"),body=$("#dlgBody"),arts=$$(".news article");
function open(a,push){body.textContent="";var f=a.querySelector(".full");
body.appendChild(el("span","tag",a.dataset.tag));body.appendChild(el("h3",null,a.querySelector("h3").textContent));
$$(".full > *",a).forEach(function(n){body.appendChild(n.cloneNode(true))});
if(!dl.open)dl.showModal();if(push)history.replaceState(null,"","#"+a.id)}
arts.forEach(function(a){a.tabIndex=0;a.setAttribute("role","button");
a.addEventListener("click",function(){open(a,true)});
a.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(a,true)}})});
$("#dlgClose").addEventListener("click",function(){dl.close()});
dl.addEventListener("click",function(e){if(e.target===dl)dl.close()});
dl.addEventListener("close",function(){if(/^#(a-)/.test(location.hash))history.replaceState(null,"","#berita")});
var h=location.hash.slice(1),t=h&&document.getElementById(h);if(t&&t.matches(".news article"))open(t,false);
})();
