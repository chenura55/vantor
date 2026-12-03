/* VANTOR animations: scroll reveal, button ripple, cart bump. Safe to delete along with css/animations.css. */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s){return document.querySelector(s)}
  var io=("IntersectionObserver" in window&&!reduce)?new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target;el.classList.add("in");io.unobserve(el);
      setTimeout(function(){el.style.setProperty("--d","0s")},1300);
    });
  },{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;

  function watch(el){
    if(el.dataset.rv)return;el.dataset.rv="1";
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.classList.add("rv");el.style.setProperty("--d",(i%4)*.09+"s");
    io?io.observe(el):el.classList.add("in");
  }
  function scan(){
    Array.prototype.forEach.call(document.querySelectorAll(".sh,.split,.news,.rev,.cat,.card,footer .fg>div"),watch);
  }
  scan();
  ["#newGrid","#bestGrid","#catGrid"].forEach(function(s){
    var g=$(s);if(g&&"MutationObserver" in window)new MutationObserver(scan).observe(g,{childList:true});
  });

  /* count badges pop when the number changes */
  function bump(el){el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}
  ["#cN","#wN"].forEach(function(s){
    var n=$(s);if(n&&"MutationObserver" in window)new MutationObserver(function(){bump(n)}).observe(n,{childList:true,characterData:true,subtree:true});
  });

  document.addEventListener("click",function(e){
    /* ripple on buttons */
    var b=e.target.closest(".btn");
    if(b&&!reduce){
      var r=document.createElement("i"),c=b.getBoundingClientRect(),d=Math.max(c.width,c.height);
      r.className="ripple";
      r.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-c.left-d/2)+"px;top:"+(e.clientY-c.top-d/2)+"px";
      b.appendChild(r);setTimeout(function(){r.remove()},650);
    }
    /* cart icon wiggles when a tee is added */
    if(e.target.closest("[data-a]")){
      var cb=$("#cBtn");
      if(cb){cb.classList.remove("wiggle");void cb.offsetWidth;cb.classList.add("wiggle");setTimeout(function(){cb.classList.remove("wiggle")},700)}
    }
  });
})();
