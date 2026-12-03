var $=function(s){return document.querySelector(s)};
var rs=function(n){return "Rs. "+n.toLocaleString("en-LK")};
function st(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var GR=["#1d1d1d","#222428","#1a1a1a"];
function art(x,bg){return x.img?'<img src="'+IMG[x.img]+'" alt="'+x.n+'" loading="lazy" width="1000" height="1339">':tee(x.c,false,bg)+tee(x.c,true,bg,1)}
function tee(c,back,bg,w){
 var dk=parseInt(c.slice(1,3),16)<110,ink=dk?"#fff":"#000";
 var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"'+(w?' class="back"':'')+'><rect width="200" height="250" fill="'+bg+'"/><path d="M60 40l25-8q15 20 30 0l25 8 45 35-20 30-20-13v125H55V92l-20 13-20-30z" fill="'+c+'" stroke="rgba(255,255,255,.22)"/>';
 return s+(back?'<text x="100" y="120" text-anchor="middle" font-family="Arial Black,Arial" font-size="15" fill="'+ink+'" letter-spacing="3">VANTOR</text>':'<path d="M85 32q15 22 30 0" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="3"/><text x="78" y="75" font-family="Arial" font-size="7" fill="'+ink+'" opacity=".7">VANTOR</text>')+'</svg>';
}
function bare(c,back){return tee(c,back,"none")}
$("#heroArt").innerHTML='<img src="'+IMG.f+'" alt="VANTOR washed black tee with embroidered logo" width="1000" height="1339">';
$("#aboutArt").innerHTML='<img src="'+IMG.w+'" alt="Oversized bone-white graphic tee" width="1000" height="1339" loading="lazy">';
var cats=[["Regular tees","t"],["Boxy and oversized","w"],["Graphic tees","g"],["Sale",""]];
$("#catGrid").innerHTML=cats.map(function(x){return '<a class="cat" href="#best">'+(x[1]?'<img src="'+IMG[x[1]]+'" alt="" loading="lazy" width="1000" height="1339">':tee("#b4552d",false,"#1d1d1d"))+'<h3>'+x[0]+'</h3><span>Shop now</span></a>'}).join("");

/* Cards */
var wish=st("vantor_wish")||[],cart=st("vantor_cart")||[];
function card(x,desc){
 var b=x.w?'-'+Math.round((1-x.p/x.w)*100)+'%':(x.t||""),on=wish.indexOf(x.id)>-1,bg=GR[x.id%3];
 return '<article class="card"><div class="pic">'+(b?'<span class="badge">'+b+'</span>':'')+
 '<button class="heart" data-w="'+x.id+'" aria-pressed="'+on+'" aria-label="Wishlist: '+x.n+'"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.500-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.500-9 9-9 9z"/></svg></button>'+
 art(x,bg)+'</div><h3>'+x.n+'</h3>'+(desc?'<p>'+x.d+'</p>':'')+
 '<div class="row"><span class="price">'+rs(x.p)+(x.w?'<s>'+rs(x.w)+'</s>':'')+'</span><button class="add" data-a="'+x.id+'">Add to cart</button></div></article>';
}
$("#newGrid").innerHTML=[P[0],P[1],P[2]].map(function(x){return card(x,1)}).join("");
function best(l){$("#bestGrid").innerHTML=l.length?l.map(function(x){return card(x,0)}).join(""):'<p class="empty">No tees match. Try “black” or “boxy”.</p>'}
best(P.slice(3));

/* Cart + wishlist */
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove("show")},1800)}
function find(id){return P.filter(function(p){return p.id==id})[0]}
function draw(){
 var n=0,sum=0;
 $("#lines").innerHTML=cart.length?cart.map(function(l){var x=find(l.id);n+=l.q;sum+=x.p*l.q;
  return '<div class="line"><div class="t">'+(x.img?'<img src="'+IMG[x.img]+'" alt="">':tee(x.c,false,GR[x.id%3]))+'</div><div><b>'+x.n+'</b><div style="color:var(--mute);font-size:13px">'+rs(x.p)+'</div><div class="qty"><button data-q="-1" data-i="'+x.id+'" aria-label="Decrease">−</button><span>'+l.q+'</span><button data-q="1" data-i="'+x.id+'" aria-label="Increase">+</button></div></div><button class="rm" data-r="'+x.id+'">Remove</button></div>'}).join(""):'<p style="color:var(--mute)">Your cart is empty. Add a tee to get started.</p>';
 $("#cN").textContent=n||"";$("#cN").dataset.n=n;$("#wN").textContent=wish.length||"";$("#wN").dataset.n=wish.length;$("#sub").textContent=rs(sum);
}
function save(){st("vantor_cart",cart);draw()}
function open(o){$("#drawer").classList.toggle("open",o);$("#shade").classList.toggle("open",o);$("#drawer").setAttribute("aria-hidden",!o);if(o)$("#xCart").focus()}
document.addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;var d=b.dataset;
 if(d.a){var l=cart.filter(function(c){return c.id==d.a})[0];l?l.q++:cart.push({id:+d.a,q:1});save();toast("Added to cart")}
 if(d.w){var w=+d.w,i=wish.indexOf(w);i>-1?wish.splice(i,1):wish.push(w);st("vantor_wish",wish);b.setAttribute("aria-pressed",i<0);draw()}
 if(d.q){var c=cart.filter(function(c){return c.id==d.i})[0];c.q+=+d.q;cart=cart.filter(function(c){return c.q>0});save()}
 if(d.r){cart=cart.filter(function(c){return c.id!=d.r});save()}
});
$("#cBtn").onclick=function(){open(true)};$("#xCart").onclick=$("#shade").onclick=function(){open(false)};
document.addEventListener("keydown",function(e){if(e.key=="Escape")open(false)});
function orderMsg(){var sum=0,rows=cart.map(function(l,i){var x=find(l.id);sum+=x.p*l.q;return (i+1)+". "+x.n+" × "+l.q+" = "+rs(x.p*l.q)});return "Hi VANTOR! I’d like to order:\n\n"+rows.join("\n")+"\n\nTotal: "+rs(sum)+"\n\nI’ll send my size here. Please confirm availability, delivery and payment. Thanks!"}
Array.prototype.forEach.call(document.querySelectorAll(".wa,.waLink"),function(a){a.href="https://wa.me/"+WA});
$("#chk").onclick=function(e){e.preventDefault();if(!cart.length){toast("Your cart is empty");return}window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(orderMsg()),"_blank","noopener")};
$("#wBtn").onclick=function(){var l=P.filter(function(p){return wish.indexOf(p.id)>-1});best(l);$("#bestH").textContent="Your wishlist";location.hash="#best"};
$("#sBtn").onclick=function(){var r=$("#sRow");r.classList.toggle("open");if(r.classList.contains("open"))$("#q").focus()};
$("#q").oninput=function(){var v=this.value.toLowerCase().trim();best(P.filter(function(p){return p.n.toLowerCase().indexOf(v)>-1}));$("#bestH").textContent=v?"Search results":"Best sellers";if(v)location.hash="#best"};
$("#menuBtn").onclick=function(){var o=$("#nav").classList.toggle("open");this.setAttribute("aria-expanded",o)};
$("#nav").onclick=function(e){if(e.target.tagName=="A")this.classList.remove("open")};
$("#nf").onsubmit=function(e){e.preventDefault();toast("Thanks! Your 10% code is on its way.");this.reset()};
draw();
