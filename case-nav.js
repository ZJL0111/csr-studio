(() => {
  const nav = document.querySelector('.case-toc');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const mark = id => links.forEach(a => {const yes=a.hash==='#'+id;a.classList.toggle('current',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  const scrollTo = el => {if(el) requestAnimationFrame(()=>el.scrollIntoView({block:'start',behavior:'instant'}));};
  if(nav.classList.contains('designnav')){
    const show = (scroll) => {
      const key = location.hash.slice(1)||'prd';
      const target = document.getElementById(key);
      const active = ['prd','system','verify'].includes(key)?key:(target?.closest('.pane')?.id||'prd');
      document.querySelectorAll('.pane').forEach(p=>p.hidden=p.id!==active);
      mark(active);
      if(target && target!==document.getElementById(active)){
        let e=target;while(e){if(e.tagName==='DETAILS')e.open=true;e=e.parentElement;}
        if(scroll)scrollTo(target);
      } else if(scroll&&location.hash) scrollTo(document.getElementById(active));
    };
    show(!!location.hash); addEventListener('hashchange',()=>show(true));
  } else {
    const sections=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
    function sync(){let active=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<=nav.getBoundingClientRect().bottom+100)active=s;mark(active.id);}
    addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);addEventListener('hashchange',()=>requestAnimationFrame(sync));sync();
  }
})();
