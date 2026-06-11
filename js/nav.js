(function(){
  async function inject(id, path){
    var el = document.getElementById(id);
    if(!el) return;
    try {
      var res = await fetch(path);
      var html = await res.text();
      el.outerHTML = html;
      // outerHTML does not execute <script> tags — re-execute them manually
      var container = (id === 'header-placeholder')
        ? document.querySelector('header') || document.body
        : document.getElementById('footer-placeholder') || document.body;
      // After outerHTML the element is replaced — search from body
      var scripts = document.querySelectorAll('header script, nav script');
      scripts.forEach(function(s) {
        var newScript = document.createElement('script');
        if (s.src) { newScript.src = s.src; }
        else { newScript.textContent = s.textContent; }
        document.head.appendChild(newScript);
      });
    } catch(e){ console.warn('[nav.js] inject failed:', path, e); }
  }

  function setActive(){
    var path = window.location.pathname;
    document.querySelectorAll('.nav-dd-menu a, #mobileMenu a').forEach(function(a){
      var href = (a.getAttribute('href') || '').split('?')[0];
      if(!href || href === '/index.html') return;
      a.classList.toggle('active', path === href || (path.includes(href) && href.length > 1));
    });
  }

  function initDropdowns(){
    // Main dropdowns — hover to open/close
    ['dd-about','dd-products','dd-invest','dd-news'].forEach(function(k){
      var wrap = document.getElementById(k);
      var menuId = 'menu-' + k.replace('dd-','');
      var menu = document.getElementById(menuId);
      if(!wrap || !menu) return;
      var timer;
      wrap.addEventListener('mouseenter', function(){
        clearTimeout(timer);
        menu.classList.add('open');
      });
      wrap.addEventListener('mouseleave', function(){
        timer = setTimeout(function(){ menu.classList.remove('open'); }, 160);
      });
    });

    // Sub-menu — "Удирдлагын баг" hover baruun tald garna
    var subWrap = document.getElementById('sub-team');
    var subMenu = document.getElementById('sub-menu-team');
    if(subWrap && subMenu){
      var subTimer;
      subWrap.addEventListener('mouseenter', function(){
        clearTimeout(subTimer);
        subMenu.classList.add('open');
      });
      subWrap.addEventListener('mouseleave', function(){
        subTimer = setTimeout(function(){ subMenu.classList.remove('open'); }, 160);
      });
    }
  }

  function initMobile(){
    var btn  = document.getElementById('hamburger');
    var menu = document.getElementById('mobileMenu');
    if(!btn || !menu) return;
    btn.addEventListener('click', function(){
      var open = menu.classList.toggle('open');
      var ic = btn.querySelector('.material-symbols-outlined');
      if(ic) ic.textContent = open ? 'close' : 'menu';
    });
    // Link дарахад mobile menu хаагдана
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        menu.classList.remove('open');
        var ic = btn.querySelector('.material-symbols-outlined');
        if(ic) ic.textContent = 'menu';
      });
    });
    document.addEventListener('click', function(e){
      if(!menu.classList.contains('open')) return;
      if(!menu.contains(e.target) && !btn.contains(e.target)){
        menu.classList.remove('open');
        var ic = btn.querySelector('.material-symbols-outlined');
        if(ic) ic.textContent = 'menu';
      }
    });
  }

  function initThemeLang(){
    // Theme
    var tb = document.getElementById('themeToggle');
    if(tb && window.toggleTheme) tb.addEventListener('click', window.toggleTheme);
    if(window.applyTheme) window.applyTheme();
    // Lang
    var lb = document.getElementById('langToggle');
    if(lb) lb.addEventListener('click', window.toggleLanguage);
    if(window.setLanguage && window.getCurrentLang){
      window.setLanguage(window.getCurrentLang());
    }
  }

  async function init(){
    // 1. Inject header + footer
    await Promise.all([
      inject('header-placeholder', '/components/header.html'),
      inject('footer-placeholder', '/components/footer.html'),
    ]);

    setActive();
    initDropdowns();
    initMobile();
    initThemeLang();
  }

  document.addEventListener('DOMContentLoaded', init);
})();