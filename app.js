(function(){
var S=window.STORE,$=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var cur=S.currency;
function money(n){return cur+n.toLocaleString("en-IN")}
// ---- placeholder catalogue (neutral; replace when the friend confirms products)
var CATS=["Men's Watch","Women's Watch","Men's Perfume","Women's Perfume","Men's Shoes","Women's Shoes","Men's Sunglasses","Women's Sunglasses","Purse","Bags"];
var MEN_SIZES=[["41","EU 41 / UK 7"],["42","EU 42 / UK 8"],["43","EU 43 / UK 9"],["44","EU 44 / UK 10"],["45","EU 45 / UK 11"]];
var WOMEN_SIZES=[["36","EU 36"],["37","EU 37"],["38","EU 38"],["39","EU 39"],["40","EU 40"]];
var P=[];
CATS.forEach(function(c,ci){for(var j=0;j<2;j++){var n=ci*2+j+1,base=[799,999,1299,1499,1799,1999][n%6],off=[79,65,55,70,60,50][n%6];P.push({id:n,name:"Product name "+(n<10?"0"+n:n),cat:c,price:base,mrp:Math.round(base/(1-off/100)/10)*10,off:off,sizes:c==="Men's Shoes"?MEN_SIZES:c==="Women's Shoes"?WOMEN_SIZES:null})}});
function sizeLabel(p,s){if(!s)return"";var l=(p.sizes||[]).filter(function(x){return x[0]===s})[0];return l?l[1]:s}
var cart=[];try{cart=JSON.parse(localStorage.getItem("cart")||"[]")}catch(e){}
function save(){try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}}
// ---- header basics
$("#brandName").textContent=S.name;$$(".fname").forEach(function(n){n.textContent=S.name});$("#yr").textContent=new Date().getFullYear();
var wa="https://wa.me/"+S.whatsapp;$("#waLink").href=wa;$("#waFloat").href=wa+"?text="+encodeURIComponent("Hi, I have a question about an order.");
var msgs=["Cash on delivery","Live video verification","Free delivery over ₹999","Easy 7 day exchange","Order on WhatsApp"];
$("#marquee").innerHTML=msgs.concat(msgs).concat(msgs).concat(msgs).map(function(m){return"<span>"+m+"</span>"}).join("");
var head=$("#head");addEventListener("scroll",function(){head.classList.toggle("scrolled",scrollY>10)},{passive:true});
$("#menuBtn").onclick=function(){$("#nav").classList.toggle("on")};$$("#nav a").forEach(function(a){a.onclick=function(){$("#nav").classList.remove("on")}});
// ---- hero slider
var slides=$$(".slide"),dots=$("#dots"),idx=0,timer;
slides.forEach(function(_,i){var b=document.createElement("button");b.setAttribute("aria-label","Slide "+(i+1));b.onclick=function(){go(i,true)};dots.appendChild(b)});
function go(n,user){idx=(n+slides.length)%slides.length;slides.forEach(function(s,i){s.classList.toggle("is-active",i===idx)});$$("button",dots).forEach(function(b,i){b.classList.toggle("on",i===idx)});clearInterval(timer);timer=setInterval(function(){go(idx+1)},5200)}
$("#prev").onclick=function(){go(idx-1)};$("#next").onclick=function(){go(idx+1)};go(0);
// ---- categories + filters + grid
$("#cats").innerHTML=CATS.map(function(c){return'<a class="cat" href="#shop" data-cat="'+c+'"><span>'+c+'</span></a>'}).join("");
$("#featured").innerHTML=[P[0],P[8]].map(function(p){return'<a class="fcard" href="#shop"><div class="pimg"><span class="off">'+p.off+'% off</span><div class="ph" data-label="Product photo"></div></div><h3 class="pname">'+p.name+'</h3><div class="price"><b>'+money(p.price)+'</b><s>'+money(p.mrp)+'</s></div></a>'}).join("");
$$(".sec-title").forEach(function(t){var w=t.textContent.trim().split(" ");if(w.length>1){var l=w.pop();t.innerHTML=w.join(" ")+" <b>"+l+"</b>"}});
$("#news").addEventListener("submit",function(e){e.preventDefault();var v=$("#newsEmail").value.trim(),m=$("#newsMsg");if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)){m.textContent="Enter a valid email address.";return}try{var l=JSON.parse(localStorage.getItem("newsletter")||"[]");l.push(v);localStorage.setItem("newsletter",JSON.stringify(l))}catch(x){}m.textContent="Thanks, you are on the list (saved on this device for now).";$("#newsEmail").value=""});
var active="All";
$("#filters").innerHTML=["All"].concat(CATS).map(function(c){return'<button class="chip'+(c==="All"?" on":"")+'" data-c="'+c+'">'+c+'</button>'}).join("");
$("#grid").innerHTML=P.map(function(p){return'<article class="pcard reveal" data-cat="'+p.cat+'" data-name="'+p.name.toLowerCase()+'"><div class="pimg"><span class="off">'+p.off+'% off</span><div class="ph" data-label="Product photo"></div><div class="quick"><button class="btn" data-quick="'+p.id+'">Order now</button></div></div><h3 class="pname">'+p.name+'</h3><div class="stars" data-rate="'+p.id+'"></div><div class="price"><b>'+money(p.price)+'</b><s>'+money(p.mrp)+'</s></div>'+(p.sizes?'<div class="sizes" role="radiogroup" aria-label="Size">'+p.sizes.map(function(z){return'<button type="button" class="sz" data-size="'+z[0]+'" title="'+z[1]+'">'+z[0]+'</button>'}).join("")+'</div>':'')+'<button class="add" data-add="'+p.id+'">Add to cart</button></article>'}).join("");
function applyFilter(){var q=$("#search").value.trim().toLowerCase(),n=0;$$(".pcard").forEach(function(c){var ok=(active==="All"||c.dataset.cat===active)&&(!q||c.dataset.name.indexOf(q)>-1);c.classList.toggle("hide",!ok);if(ok)n++});$("#empty").hidden=n>0}
$("#filters").onclick=function(e){var b=e.target.closest(".chip");if(!b)return;active=b.dataset.c;$$(".chip").forEach(function(x){x.classList.toggle("on",x===b)});applyFilter()};
$("#cats").onclick=function(e){var a=e.target.closest(".cat");if(!a)return;active=a.dataset.cat;$$(".chip").forEach(function(x){x.classList.toggle("on",x.dataset.c===active)});applyFilter()};
$("#search").oninput=function(){applyFilter();if($("#search").value)$("#shop").scrollIntoView()};
// ---- reviews (placeholder seeds + local ones)
var NAMES=["Customer A","Customer B","Customer C","Customer D","Customer E","Customer F"];
var TEXTS=["Sample review text. Replace with real customer feedback.","Sample: arrived on time and matched the video check.","Sample: easy cash on delivery, packaging was neat.","Sample: good value, would order again.","Sample: the WhatsApp updates were helpful.","Sample: decent, took a day longer than expected."];
var RV=[];for(var k=0;k<12;k++){var pid=(k%12)+1;RV.push({product:pid,name:NAMES[k%6],rating:[5,4,5,4,3,5][k%6],text:TEXTS[k%6],seed:true,at:"Sample"})}
try{RV=RV.concat(JSON.parse(localStorage.getItem("reviews")||"[]"))}catch(e){}
var rf="all";
function star(n){var s="";for(var i=1;i<=5;i++)s+=i<=Math.round(n)?"★":"☆";return s}
function avg(list){return list.length?list.reduce(function(s,r){return s+r.rating},0)/list.length:0}
function renderReviews(){
  var list=rf==="all"?RV:RV.filter(function(r){return r.product==rf});
  var a=avg(list);$("#rvAvg").textContent=a.toFixed(1);$("#rvStars").textContent=star(a);$("#rvStars").className="stars big";$("#rvCount").textContent=list.length+" review"+(list.length===1?"":"s");
  $("#rvBars").innerHTML=[5,4,3,2,1].map(function(n){var c=list.filter(function(r){return r.rating===n}).length;return'<div class="rv-bar"><span>'+n+'★</span><i style="--w:'+(list.length?Math.round(c/list.length*100):0)+'%"></i><span>'+c+'</span></div>'}).join("");
  $("#rvList").innerHTML=list.slice().reverse().slice(0,9).map(function(r){var p=find(r.product);return'<article class="rv"><header><b>'+esc(r.name)+'</b><span class="stars">'+star(r.rating)+'</span></header><small>'+(r.seed?"Sample review":"Posted by a visitor")+'<span class="tag">'+esc(p?p.name:"Product")+'</span></small><p>'+esc(r.text)+'</p></article>'}).join("")||'<p class="empty">No reviews yet for this product.</p>';
  $$("[data-rate]").forEach(function(el){var l=RV.filter(function(r){return r.product==el.dataset.rate});el.innerHTML=star(avg(l))+' <small style="color:#6a707a;letter-spacing:0">'+avg(l).toFixed(1)+' ('+l.length+')</small>'});
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
// ---- cart
function find(id){return P.filter(function(p){return p.id==id})[0]}
function key(i){return i.id+"|"+(i.size||"")}
function total(){return cart.reduce(function(s,i){return s+find(i.id).price*i.q},0)}
function count(){return cart.reduce(function(s,i){return s+i.q},0)}
function render(){
  var c=count(),bd=$("#cartCount");bd.textContent=c;bd.classList.remove("pop");void bd.offsetWidth;bd.classList.add("pop");
  $("#cartItems").innerHTML=cart.length?cart.map(function(i){var p=find(i.id),k=key(i);return'<div class="citem"><div class="ph"></div><div><b>'+p.name+'</b><small>'+money(p.price)+(i.size?" · "+sizeLabel(p,i.size):"")+'</small><div class="qty"><button data-dec="'+k+'" aria-label="Less">−</button><span>'+i.q+'</span><button data-inc="'+k+'" aria-label="More">+</button></div></div><button class="rm" data-rm="'+k+'">Remove</button></div>'}).join(""):'<p class="cempty">Your cart is empty.</p>';
  $("#subtotal").textContent=money(total());$("#checkoutBtn").disabled=!cart.length;$("#checkoutBtn").style.opacity=cart.length?1:.45;save();
}
function add(id,size){var k=id+"|"+(size||""),it=cart.filter(function(i){return key(i)===k})[0];if(it)it.q++;else cart.push({id:+id,q:1,size:size||""});render()}
function byKey(k){return cart.filter(function(i){return key(i)===k})[0]}
var tt;function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("on")},2000)}
function drawer(on){$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on)}
function pickedSize(el){var card=el.closest(".pcard"),p=find((el.dataset.add||el.dataset.quick));if(!p.sizes)return"";var b=card.querySelector(".sz.on");if(!b){var g=card.querySelector(".sizes");g.classList.remove("shake");void g.offsetWidth;g.classList.add("shake");toast("Pick a size first");return null}return b.dataset.size}
document.addEventListener("click",function(e){
  var t=e.target,a=t.closest("[data-add]"),q=t.closest("[data-quick]"),inc=t.closest("[data-inc]"),dec=t.closest("[data-dec]"),rm=t.closest("[data-rm]"),sz=t.closest(".sz");
  if(sz){$$(".sz",sz.parentNode).forEach(function(x){x.classList.toggle("on",x===sz&&!x.classList.contains("on"))})}
  else if(a){var s=pickedSize(a);if(s===null)return;add(a.dataset.add,s);toast("Added to cart")}
  else if(q){var s2=pickedSize(q);if(s2===null)return;add(q.dataset.quick,s2);openModal()}
  else if(inc){var i1=byKey(inc.dataset.inc);if(i1){i1.q++;render()}}
  else if(dec){var it=byKey(dec.dataset.dec);if(it&&--it.q<=0)cart=cart.filter(function(i){return i!==it});render()}
  else if(rm){cart=cart.filter(function(i){return key(i)!==rm.dataset.rm});render()}
});
$("#cartBtn").onclick=function(){drawer(true)};$("#closeCart").onclick=function(){drawer(false)};$("#scrim").onclick=function(){drawer(false)};
// ---- order modal
var modal=$("#modal"),form=$("#orderForm");
function openModal(){if(!cart.length)return;drawer(false);$("#summary").innerHTML=cart.map(function(i){var p=find(i.id);return"<div><span>"+p.name+(i.size?" ("+sizeLabel(p,i.size)+")":"")+" × "+i.q+"</span><span>"+money(p.price*i.q)+"</span></div>"}).join("")+'<div><b>Total (pay on delivery)</b><b>'+money(total()+S.codFee)+"</b></div>";form.hidden=false;$("#done").hidden=true;modal.classList.add("on")}
function closeModal(){modal.classList.remove("on")}
$("#checkoutBtn").onclick=openModal;$("#closeModal").onclick=closeModal;$("#doneClose").onclick=closeModal;modal.onclick=function(e){if(e.target===modal)closeModal()};
addEventListener("keydown",function(e){if(e.key==="Escape"){closeModal();drawer(false)}});
$("#videoCta").onclick=function(){if(!cart.length){toast("Add a product first");$("#shop").scrollIntoView();return}openModal()};
var rules={name:function(v){return v.trim().length>=2||"Enter your full name"},phone:function(v){return/^[6-9]\d{9}$/.test(v)||"Enter a valid 10 digit mobile number"},email:function(v){return/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim())||"Enter a valid email"},address:function(v){return v.trim().length>=10||"Enter house name, building and landmark"},pincode:function(v){return/^\d{6}$/.test(v)||"Enter a 6 digit pincode"}};
// ---- OTP (UI placeholder: nothing is sent; demo code below)
var DEMO_OTP="123456",verified=false,otpTimer;
function otpReset(){verified=false;$("#otpBox").hidden=true;$("#otpStatus").textContent="";$("#otpStatus").className="otp-status";$("#sendOtp").disabled=false;$("#sendOtp").textContent="Send OTP";form.elements.otp.value="";clearInterval(otpTimer)}
form.elements.phone.addEventListener("input",function(){if(verified||!$("#otpBox").hidden)otpReset()});
$("#sendOtp").onclick=function(){var r=rules.phone(form.elements.phone.value),lab=form.elements.phone.closest("label");lab.classList.toggle("bad",r!==true);$("small",lab).textContent=r===true?"":r;if(r!==true)return;
  $("#otpBox").hidden=false;$("#otpStatus").className="otp-status";$("#otpStatus").textContent="Demo only, no SMS sent. Use code "+DEMO_OTP+".";var n=30,b=$("#sendOtp");b.disabled=true;clearInterval(otpTimer);otpTimer=setInterval(function(){b.textContent="Resend in "+n+"s";if(n--<=0){clearInterval(otpTimer);b.disabled=false;b.textContent="Resend OTP"}},1000);b.textContent="Resend in 30s";form.elements.otp.focus()};
$("#verifyOtp").onclick=function(){var ok=form.elements.otp.value.trim()===DEMO_OTP,st=$("#otpStatus");verified=ok;st.className="otp-status "+(ok?"ok":"bad");st.textContent=ok?"✓ Number verified":"Wrong code, try again";if(ok){clearInterval(otpTimer);$("#sendOtp").textContent="Verified";$("#sendOtp").disabled=true}};
form.addEventListener("submit",function(e){
  e.preventDefault();var ok=true,d={};
  Object.keys(rules).forEach(function(k){var el=form.elements[k],r=rules[k](el.value),lab=el.closest("label");lab.classList.toggle("bad",r!==true);$("small",lab).textContent=r===true?"":r;if(r!==true)ok=false;d[k]=el.value.trim()});
  if(!verified){$("#otpStatus").className="otp-status bad";$("#otpStatus").textContent="Verify your number with the OTP to place the order";ok=false}
  if(!ok)return;
  d.otpVerified=true;d.video=form.elements.video.checked;d.items=cart.map(function(i){var p=find(i.id);return{id:p.id,name:p.name,size:sizeLabel(p,i.size),qty:i.q,price:p.price}});d.total=total()+S.codFee;d.payment="COD";d.at=new Date().toISOString();
  var text="*New COD order*\nName: "+d.name+"\nContact: "+d.phone+" (OTP verified)\nEmail: "+d.email+"\nAddress: "+d.address+"\nPincode: "+d.pincode+"\n"+d.items.map(function(i){return i.name+(i.size?" ["+i.size+"]":"")+" x"+i.qty+" ("+money(i.price*i.qty)+")"}).join("\n")+"\nTotal: "+money(d.total)+" (COD)\nVideo check: "+(d.video?"Yes":"No");
  if(S.ordersEndpoint){fetch(S.ordersEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).catch(function(){})}
  else{try{var o=JSON.parse(localStorage.getItem("orders")||"[]");o.push(d);localStorage.setItem("orders",JSON.stringify(o))}catch(x){}}
  $("#doneMsg").textContent="Thanks "+d.name.split(" ")[0]+". Total "+money(d.total)+", pay on delivery."+(d.video?" We will message you a time for the video check.":"");
  $("#doneWa").href=wa+"?text="+encodeURIComponent(text);
  form.hidden=true;$("#done").hidden=false;cart=[];render();form.reset();otpReset();
});
// ---- reveal on scroll + count up
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;setTimeout(function(){el.classList.add("in")},(el.dataset.d|0));io.unobserve(el);$$("[data-count]",el).forEach(countUp)}})},{threshold:.12});
function stagger(sel){$$(sel).forEach(function(n,i){n.dataset.d=(i%4)*90})}
stagger(".pcard");stagger(".steps li");stagger(".card");
$$(".reveal").forEach(function(n){io.observe(n)});
function countUp(n){var to=+n.dataset.count,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1400);n.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString("en-IN");if(p<1)requestAnimationFrame(f)})(t0)}
render();
// reviews wiring
var opts=P.map(function(p){return'<option value="'+p.id+'">'+p.name+'</option>'}).join("");
$("#rvFilter").innerHTML='<option value="all">All products</option>'+opts;$("#rvProduct").innerHTML=opts;
$("#rvFilter").onchange=function(){rf=this.value;renderReviews()};
var rate=0,pick=$("#rvPick");
pick.innerHTML=[1,2,3,4,5].map(function(n){return'<button type="button" role="radio" aria-label="'+n+' star" data-n="'+n+'">★</button>'}).join("");
pick.onclick=function(e){var b=e.target.closest("button");if(!b)return;rate=+b.dataset.n;$$("button",pick).forEach(function(x){x.classList.toggle("on",+x.dataset.n<=rate)});$("#rvRateErr").textContent=""};
$("#rvOpen").onclick=function(){var f=$("#rvForm");f.hidden=!f.hidden;if(!f.hidden)f.scrollIntoView({block:"center"})};
$("#rvForm").addEventListener("submit",function(e){e.preventDefault();var f=e.target,ok=true;
  if(!rate){$("#rvRateErr").textContent="Pick a star rating";ok=false}
  [["name",2,"Enter your name"],["text",10,"Write at least a few words"]].forEach(function(x){var el=f.elements[x[0]],lab=el.closest("label"),bad=el.value.trim().length<x[1];lab.classList.toggle("bad",bad);$("small",lab).textContent=bad?x[2]:"";if(bad)ok=false});
  if(!ok)return;
  var r={product:+f.elements.product.value,name:f.elements.name.value.trim(),rating:rate,text:f.elements.text.value.trim(),at:new Date().toISOString()};
  RV.push(r);try{var mine=JSON.parse(localStorage.getItem("reviews")||"[]");mine.push(r);localStorage.setItem("reviews",JSON.stringify(mine))}catch(x){}
  f.reset();rate=0;$$("button",pick).forEach(function(x){x.classList.remove("on")});f.hidden=true;rf="all";$("#rvFilter").value="all";renderReviews();toast("Thanks, review posted");$("#rvList").scrollIntoView({block:"center"});
});
renderReviews();
})();
