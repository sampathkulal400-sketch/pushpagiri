// Change the WhatsApp number (country code + number, no + or spaces)
const WA="919448494388",PER=24;
const $=s=>document.querySelector(s),inr=n=>"₹"+n.toLocaleString("en-IN");
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
$("#nP").dataset.to=P.length;
$("#waF").href=wa("Hello Pushpagiri, I would like to know more about your plants.");
const CATS=[["Lotus","Sacred, scented and spectacular","12"],["Bowl Lotus","Compact blooms for tubs and bowls","74"],["Waterlily","Star-shaped flowers in every colour","95"],["Aquatic Plants","Pond plants that finish the look","86"]];
let cur="All",shown=PER,B=[];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);if(e.target.closest(".stats"))0}}),{threshold:.12});
const watch=r=>r.querySelectorAll(".rv:not(.in)").forEach((e,i)=>{e.style.transitionDelay=Math.min(i%4,3)*90+"ms";io.observe(e)});
$("#catGrid").innerHTML=CATS.map(([n,d,i])=>`<a class="cat rv" href="#catalogue" data-c="${n}"><img src="${IMG[i]}" alt="${n}" loading="lazy"><div><h3>${n}</h3><small>${d}</small></div></a>`).join("");
$("#catGrid").onclick=e=>{const a=e.target.closest(".cat");if(a)setCat(a.dataset.c)};
$("#filters").innerHTML=["All",...CATS.map(c=>c[0]),"Seedlings"].map(n=>`<button class="chip" data-c="${n}">${n}</button>`).join("");
$("#filters").onclick=e=>{if(e.target.dataset.c)setCat(e.target.dataset.c)};
function setCat(n){cur=n;shown=PER;render()}
["q","so","pf"].forEach(i=>$("#"+i).oninput=()=>{shown=PER;render()});
function list(){const q=$("#q").value.trim().toLowerCase(),pf=+$("#pf").value,so=$("#so").value;
let l=P.filter(p=>(cur==="All"||p[1]===cur)&&(!q||(p[0]+" "+p[1]).toLowerCase().includes(q))&&(!pf||(pf===99999?p[2]>1000:p[2]<=pf)));
return l.sort((a,b)=>so==="a"?a[2]-b[2]:so==="d"?b[2]-a[2]:a[0].localeCompare(b[0],"en",{numeric:true}))}
function render(){document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("on",b.dataset.c===cur));
const l=list(),v=l.slice(0,shown);
$("#grid").innerHTML=v.length?v.map(p=>`<article class="card rv"><div class="ph"><img src="${IMG[p[3]]}" alt="${p[0]} ${p[1]}" loading="lazy"></div><div class="in"><span class="tag">${p[1]}</span><h3>${p[0]}</h3><div class="price">${inr(p[2])} <small>+ cc</small></div><div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="${wa("Hello Pushpagiri, I am interested in "+p[0]+" ("+p[1]+", "+inr(p[2])+"). Is it available?")}">Enquire on WhatsApp</a></div></div></article>`).join(""):`<p class="none">No plants found. Try another search.</p>`;
$("#more").style.display=l.length>shown?"":"none";watch($("#grid"))}
$("#more").onclick=()=>{shown+=PER;render()};
addEventListener("scroll",()=>$("#hd").classList.toggle("sc",scrollY>20),{passive:true});
const pe=$("#hero");for(let i=0;i<12;i++){const s=document.createElement("i");s.className="petal";s.style.cssText=`left:${Math.random()*100}%;animation-duration:${9+Math.random()*9}s;animation-delay:${-Math.random()*14}s;transform:scale(${.6+Math.random()*.8})`;pe.appendChild(s)}
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.disconnect();document.querySelectorAll(".stats b").forEach(b=>{const to=+b.dataset.to,pre=b.dataset.pre||"",suf=b.dataset.suf||"";let t0;const st=ts=>{t0=t0||ts;const k=Math.min((ts-t0)/1400,1);b.textContent=pre+Math.round(to*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)})}),{threshold:.4});
co.observe($(".stats"));
render();watch(document);
