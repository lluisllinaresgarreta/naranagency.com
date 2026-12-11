/* Interactive product page demo */
(function(){
  function eur(v){ return v.toFixed(2).replace('.', ',') + ' €'; }
  var M = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  function addBiz(d, n){ d = new Date(d); while(n > 0){ d.setDate(d.getDate() + 1); var w = d.getDay(); if(w !== 0 && w !== 6) n--; } return d; }
  function fmt(d){ return d.getDate() + ' ' + M[d.getMonth()]; }
  document.querySelectorAll('[data-pdp]').forEach(function(w){
    var $ = function(s){ return w.querySelector(s); }, $$ = function(s){ return [].slice.call(w.querySelectorAll(s)); };
    var st = {price: 29.9, q: 1, sub: true, cart: 0};
    /* gallery */
    var slides = $$('.pg-s'), thumbs = $$('.pg-t'), vid = $('.pg-vid'), idx = 0;
    function show(i){
      idx = (i + slides.length) % slides.length;
      slides.forEach(function(s, k){ s.classList.toggle('on', k === idx); });
      thumbs.forEach(function(t){ t.classList.toggle('on', t.getAttribute('data-i') == idx); });
      if(vid){ vid.classList.remove('on'); vid.pause(); }
    }
    thumbs.forEach(function(t){ t.addEventListener('click', function(){
      if(t.hasAttribute('data-v')){ slides.forEach(function(s){ s.classList.remove('on'); }); thumbs.forEach(function(x){ x.classList.toggle('on', x === t); }); vid.classList.add('on'); var p = vid.play(); if(p && p.catch) p.catch(function(){}); }
      else show(+t.getAttribute('data-i'));
    }); });
    var pr = $('.pg-prev'), nx = $('.pg-next');
    if(pr) pr.addEventListener('click', function(){ show(idx - 1); });
    if(nx) nx.addEventListener('click', function(){ show(idx + 1); });
    /* price logic */
    function render(){
      var disc = st.q === 2 ? .9 : st.q === 3 ? .8 : 1;
      var one = st.price * st.q * disc, sub = one * .85, cur = st.sub ? sub : one;
      var set = function(sel, v){ $$(sel).forEach(function(e){ e.textContent = v; }); };
      set('[data-p-one]', eur(one)); set('[data-p-sub]', eur(sub)); set('[data-p-was]', eur(one));
      set('[data-atc-p]', eur(cur)); set('[data-atc-p2]', eur(cur)); set('[data-p-kl]', eur(cur / 3));
    }
    $$('[data-size]').forEach(function(b){ b.addEventListener('click', function(){
      $$('[data-size]').forEach(function(x){ x.classList.toggle('on', x === b); });
      st.price = +b.getAttribute('data-price'); var l = $('[data-size-l]'); if(l) l.textContent = b.textContent;
      if(b.getAttribute('data-size') === '50') show(2); else show(0);
      render();
    }); });
    $$('[data-q]').forEach(function(b){ b.addEventListener('click', function(){
      $$('[data-q]').forEach(function(x){ x.classList.toggle('on', x === b); }); st.q = +b.getAttribute('data-q'); render();
    }); });
    $$('.pq-opt').forEach(function(o){ o.addEventListener('click', function(){
      $$('.pq-opt').forEach(function(x){ x.classList.toggle('on', x === o); }); st.sub = o.getAttribute('data-opt') === 'sub'; render();
    }); });
    /* cart */
    var badge = $('[data-cart]');
    function addCart(n, btn, lbl){
      st.cart += n; if(badge){ badge.textContent = st.cart; badge.classList.add('bump'); setTimeout(function(){ badge.classList.remove('bump'); }, 400); }
      if(btn){ btn.classList.add('done'); var l = lbl || btn; var old = l.textContent; l.textContent = 'Añadido ✓'; setTimeout(function(){ btn.classList.remove('done'); l.textContent = old; }, 1600); }
    }
    var atc = $('[data-atc]'); if(atc) atc.addEventListener('click', function(){ addCart(st.q, atc, $('[data-atc-l]')); });
    var atc2 = $('[data-atc2]'); if(atc2) atc2.addEventListener('click', function(){ addCart(st.q, null); if(atc) atc.click(); st.cart -= st.q; });
    var x = $('[data-x]'); if(x) x.addEventListener('click', function(){ addCart(1, x); });
    /* ugc */
    var u = $('[data-ugc]'); if(u){ var uv = u.querySelector('video'); u.addEventListener('click', function(){ if(uv.paused){ var p = uv.play(); if(p && p.catch) p.catch(function(){}); u.classList.add('playing'); } else { uv.pause(); u.classList.remove('playing'); } }); }
    /* dates */
    var now = new Date(), d1 = addBiz(now, 1), d2 = addBiz(now, 2), d3 = addBiz(now, 3);
    var e0 = $('[data-d0]'), e1 = $('[data-d1]'), e2 = $('[data-d2]');
    if(e0) e0.textContent = fmt(now); if(e1) e1.textContent = fmt(d1); if(e2) e2.textContent = fmt(d2) + '–' + fmt(d3);
    render();
    /* notes <-> pins */
    var sec = w.closest('.pdp-sec');
    if(sec){
      sec.querySelectorAll('[data-note]').forEach(function(li){
        var n = li.getAttribute('data-note'), ppin = w.querySelector('[data-pin="' + n + '"]');
        li.addEventListener('mouseenter', function(){ if(ppin) ppin.classList.add('hl'); });
        li.addEventListener('mouseleave', function(){ if(ppin) ppin.classList.remove('hl'); });
        if(ppin){ ppin.addEventListener('mouseenter', function(){ li.classList.add('hl'); }); ppin.addEventListener('mouseleave', function(){ li.classList.remove('hl'); }); }
      });
    }
  });
})();
