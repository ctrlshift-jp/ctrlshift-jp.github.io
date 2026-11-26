(function(){
  if(!('IntersectionObserver' in window)) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els=document.querySelectorAll('.rows li,.case,.quote,.steps li,.fit>div,h2.ttl,.about>*,.band .wrap,svg.compare');
  var io=new IntersectionObserver(function(es){
    es.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } });
  },{threshold:0.12});
  els.forEach(function(e){ e.classList.add('rv'); io.observe(e); });
})();
