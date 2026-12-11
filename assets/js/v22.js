/* NARAN v22 */
(function(){
  if(!window.NARAN || !NARAN.ready) return;
  NARAN.ready(function(N){
    var gsap = N.gsap, ST = N.ST;
    var $ = function(s, c){ return (c || document).querySelector(s); };
    var $$ = function(s, c){ return [].slice.call((c || document).querySelectorAll(s)); };
    var reduced = !!N.reduced;
    var mobile = function(){ return window.matchMedia('(max-width: 900px)').matches; };

    /* ---------- Home method: steps appear as you scroll ---------- */
    (function(){
      var wrap = $('.mt3-steps'); if(!wrap) return;
      var steps = $$('.ms', wrap), fill = $('.mt3-line i', wrap), count = $('.mt3-count b');
      if(reduced){ steps.forEach(function(s){ s.classList.add('is-in', 'is-on'); }); if(fill) fill.style.transform = 'scaleY(1)'; return; }
      steps.forEach(function(s, i){
        ST.create({trigger:s, start:'top 82%', onEnter:function(){ s.classList.add('is-in'); }});
        ST.create({trigger:s, start:'top 58%', end:'bottom 58%', onToggle:function(self){
          if(!self.isActive) return;
          steps.forEach(function(o, k){ o.classList.toggle('is-on', k === i); });
          if(count) count.textContent = '0' + (i + 1);
        }});
      });
      if(fill) gsap.to(fill, {scaleY:1, ease:'none', scrollTrigger:{trigger:wrap, start:'top 60%', end:'bottom 60%', scrub:.4}});
    })();

    /* ---------- Web: sticky browser story on mobile too ---------- */
    (function(){
      var grid = $('.sy-grid'), main = $('.sy-main'); if(!grid || !main) return;
      var scrs = $$('.scr', main), items = $$('.sy-it', grid), dots = $$('.sy-prog i', grid), triggers = [], cur = -1;
      function setState(i){
        if(i === cur) return; cur = i;
        scrs.forEach(function(s, k){ s.classList.toggle('is-on', k === i); });
        items.forEach(function(s, k){ s.classList.toggle('is-on', k === i); });
        dots.forEach(function(d, k){ d.classList.toggle('on', k === i); });
      }
      function apply(){
        triggers.forEach(function(t){ t.kill(); }); triggers = [];
        if(mobile()){
          grid.classList.add('sy-m'); cur = -1; setState(0);
          items.forEach(function(it, k){
            triggers.push(ST.create({trigger:it, start:'top 62%', end:'bottom 62%', onToggle:function(s){ if(s.isActive) setState(k); }}));
          });
          window.dispatchEvent(new Event('resize'));
        } else {
          grid.classList.remove('sy-m');
        }
        ST.refresh();
      }
      apply();
      var w = window.innerWidth;
      window.addEventListener('resize', function(){ if((w <= 900) !== (window.innerWidth <= 900)){ w = window.innerWidth; apply(); } });
    })();

    /* ---------- Paid: creative test plays as a carousel on mobile ---------- */
    (function(){
      var grid = $('.ab-grid'); if(!grid) return;
      var cards = $$('.ab-card', grid); if(cards.length < 2) return;
      var dots = document.createElement('div'); dots.className = 'ab-dots';
      cards.forEach(function(){ dots.appendChild(document.createElement('i')); });
      grid.parentNode.insertBefore(dots, grid.nextSibling);
      var di = $$('i', dots), idx = 0, timer = null, visible = false, userAt = 0;
      function mark(i){ di.forEach(function(d, k){ d.classList.toggle('on', k === i); }); }
      function go(i){
        idx = (i + cards.length) % cards.length;
        var c = cards[idx];
        grid.scrollTo({left:c.offsetLeft - (grid.clientWidth - c.offsetWidth) / 2, behavior:'smooth'});
        mark(idx);
      }
      function tick(){ if(!mobile() || !visible || Date.now() - userAt < 5000) return; go(idx + 1); }
      function setup(){ grid.classList.toggle('ab-car', mobile()); mark(idx); }
      setup(); window.addEventListener('resize', setup);
      grid.addEventListener('scroll', function(){
        if(!mobile()) return;
        var mid = grid.scrollLeft + grid.clientWidth / 2, best = 0, bd = 1e9;
        cards.forEach(function(c, k){ var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if(d < bd){ bd = d; best = k; } });
        idx = best; mark(best);
      }, {passive:true});
      ['touchstart', 'pointerdown'].forEach(function(e){ grid.addEventListener(e, function(){ userAt = Date.now(); }, {passive:true}); });
      new IntersectionObserver(function(en){ visible = en[0].isIntersecting; }, {threshold:.35}).observe(grid);
      if(!reduced) timer = setInterval(tick, 2600);
    })();
  });
})();
