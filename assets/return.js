// Shared by the project picker on the portfolio and the toolbar on each demo.
(() => {
  const host = document.currentScript.parentElement;
  const root = host.attachShadow({mode:'open'});
  const projects = [
    ['token-lab', 'Token Lab', 'Tokenização e vetores', 'Tokenization and vectors'],
    ['attention-lab', 'Attention Lab', 'Transformers e atenção', 'Transformers and attention'],
    ['mini-gpt', 'MiniGPT', 'Treino e geração', 'Training and generation'],
    ['inside-the-black-box', 'Inside the Black Box', 'Interpretabilidade', 'Interpretability'],
    ['orbit', 'Orbit', 'RAG e busca híbrida', 'RAG and hybrid retrieval'],
    ['agent-autopsy', 'Agent Autopsy', 'Sistemas multiagentes', 'Multi-agent systems'],
    ['babel', 'Babel', 'Aprendizado por reforço', 'Reinforcement learning'],
    ['shortcut-hunter', 'Shortcut Hunter', 'Pesquisa de mestrado · FEI', 'Master’s research · FEI'],
    ['aftertaste', 'Aftertaste', 'Sistemas de recomendação', 'Recommender systems']
  ];
  const current = projects.findIndex(p => p[0] === host.dataset.demo);
  const onSite = current === -1;
  const icons = {
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
    prev:'<path d="m15 5-7 7 7 7"/>', next:'<path d="m9 5 7 7-7 7"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>'
  };
  const icon = k => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
  const byId = id => root.getElementById(id);
  const picker = '<button id="choose" aria-haspopup="dialog" aria-controls="projects">'+icon('grid')+'<span></span></button>';
  root.innerHTML = `
  <style>
    :host{display:block;color:#f7f6fc;color-scheme:dark;font:500 14px/1.35 system-ui,sans-serif;text-align:left;letter-spacing:normal}
    :host([data-demo]){background:#0c0d13;box-shadow:inset 0 -1px #ffffff22}
    :host(:not([data-demo])){margin-left:auto;font-family:Instrument,system-ui,sans-serif}
    *{box-sizing:border-box}
    a,button{font:inherit;text-decoration:none;color:inherit;cursor:pointer;background:none;border:0;padding:0;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}
    svg{width:17px;height:17px;flex:none}
    :focus-visible{outline:2px solid #c5b3ff;outline-offset:-3px;border-radius:8px}
    .strip{max-width:1320px;width:90%;margin:auto;height:44px;display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:13px}
    .strip a,.strip button{height:100%;color:#d6d5e1}
    #home{gap:11px}
    #home img{width:35px}
    #home .short{display:none}
    #series{display:flex;align-items:center;gap:10px;font-size:.82rem;color:#bab9c8;white-space:nowrap}
    #series b{font:500 .8rem ui-monospace,monospace;color:#c5afff}
    @media(max-width:1170px){#series span{display:none}}
    @media(max-width:480px){.strip #choose span{display:none}.strip #choose{width:42px}}
    .move{display:flex;height:100%;gap:8px}
    .move a{padding:0 8px;min-width:42px}
    .move a svg,#choose svg{color:#bca8ff}
    #choose{height:44px;padding:0 14px;font-size:15px;font-weight:580;color:#d8ccff;background:#b59cff0d;border:1px solid #b9a5ff44;border-radius:10px}
    .move #choose{height:100%;background:none;border:0;border-radius:0;font:inherit}
    dialog{margin:auto;padding:0;width:min(405px,calc(100% - 28px));max-width:none;max-height:calc(100vh - 30px);max-height:calc(100dvh - 30px);overscroll-behavior:contain;scrollbar-width:thin;background:#14141c;border:1px solid #383843;border-radius:19px;color:#faf9ff;box-shadow:0 18px 90px #0009;font:inherit}
    dialog::backdrop{background:#06060bb8;backdrop-filter:blur(5px)}
    .title{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;background:#14141c;padding:12px 12px 10px 21px;border-bottom:1px solid #31313b}
    h2{font-size:19px;letter-spacing:-.035em;font-weight:630;margin:0}
    #close{width:42px;height:42px;border-radius:10px;color:#cccbd7}
    #close svg{width:21px;height:21px}
    #list{padding:7px}
    .row{display:flex;align-items:center;justify-content:flex-start;gap:15px;padding:11px 14px;min-height:59px;border-radius:11px;white-space:normal}
    .num{font:12px monospace;color:#a899d5}
    .copy{display:grid;gap:2px}
    .copy strong{font-size:15px;font-weight:600;letter-spacing:-.02em}
    .copy small{font-size:12px;color:#b5b5c5;font-weight:400}
    .row svg,.here{margin-left:auto;color:#b5b4c1}
    [aria-current]{background:#29233f;color:#e0d5ff}
    .here{font-size:12px;color:#cdbdff}
    @media(hover:hover){
      .strip a:hover,.move #choose:hover{color:#fff}
      .move a:hover,.move #choose:hover,#close:hover,#choose:hover,a.row:hover{background:#ffffff10;color:#fff}
      a.row:hover svg{color:#cab9ff}
    }
    @media(max-width:860px){
      .move a span{display:none}.move{gap:0}.move #choose{padding:0 10px}
    }
    @media(max-width:520px){
      .strip{width:94%}#home{gap:8px}#home .long{display:none}#home .short{display:inline}.move #choose{gap:6px;padding:0 6px}
      .row{gap:11px;padding-inline:11px}
    }
    @media(max-width:365px){
      .strip{width:96%;gap:3px;font-size:12px}
      #home{gap:5px}#home img{width:28px}
      #series b{font-size:12px}
      .move a,.strip #choose{min-width:40px;width:40px}
    }
    @media(max-width:309px){.strip #home .short{display:none}.move a,.strip #choose{min-width:34px;width:34px}}
    @media(min-width:861px){
      .move a{width:clamp(151px,16vw,174px);padding:0 5px}
      #prev{justify-content:flex-start}#next{justify-content:flex-end}
      #series{justify-content:center;min-width:62px}
    }
    @media(max-width:359px){
      .copy small{font-size:11px}.here{font-size:11px}.row{gap:8px;padding-inline:9px}
    }
  </style>
  `+(onSite ? picker : `
    <nav class="strip">
      <a id="home"><img src="../../assets/go.svg" alt=""><span class="long"></span><span class="short"></span></a>
      <span id="series"><span></span><b></b></span>
      <div class="move">
        <a id="prev">${icon('prev')}<span></span></a>
        ${picker}
        <a id="next"><span></span>${icon('next')}</a>
      </div>
    </nav>`)+`
    <dialog id="projects" aria-labelledby="heading">
      <div class="title"><h2 id="heading"></h2><button id="close" autofocus>${icon('close')}</button></div>
      <div id="list"></div>
    </dialog>`;

  const dialog = byId('projects');
  byId('choose').onclick = () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  byId('close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target === dialog || e.target.closest('a')) dialog.close();
  });

  // A normal fragment is sufficient even without storage, or on a direct visit.
  function homeTarget(slug) {
    if (slug === 'shortcut-hunter') {
      try {
        const entry = JSON.parse(sessionStorage.getItem('lab:origin'));
        if (entry?.id === 'research-demo') return entry.id;
      } catch {}
    }
    return 'demo-' + slug;
  }

  function render(lang) {
    const en = lang.startsWith('en');
    const t = (pt, english) => en ? english : pt;
    const url = slug => (onSite ? 'lab/' : '../') + slug + '/' + t('index.html','en.html');
    const title = t('Escolher projeto','Choose a project');
    byId('heading').textContent = title;
    byId('close').setAttribute('aria-label',t('Fechar','Close'));
    byId('choose').querySelector('span').textContent = onSite ? title : t('Projetos','Projects');
    if (!onSite) byId('choose').setAttribute('aria-label', t('Projetos','Projects'));
    byId('list').innerHTML = projects.map(([slug, name, pt, english], i) => {
      const label = '<span class="num" aria-hidden="true">'+(slug==='aftertaste'?'＋':'0'+(i+1))+'</span><span class="copy"><strong>'+name+'</strong><small>'+t(pt,english)+'</small></span>';
      return i === current
        ? '<div class="row" aria-current="page">'+label+'<span class="here">'+t('Atual','Current')+'</span></div>'
        : '<a class="row" href="'+url(slug)+'">'+label+icon('arrow')+'</a>';
    }).join('');
    if (onSite) return;

    root.querySelector('nav').setAttribute('aria-label',t('Projetos do portfólio','Portfolio projects'));
    const extra = projects[current][0] === 'aftertaste';
    const series = byId('series');
    series.querySelector('span').textContent = extra ? 'Cinema' : t('Anatomia de um assistente de IA','Anatomy of an AI Assistant');
    series.querySelector('b').textContent = extra ? 'Extra' : '0'+(current+1)+' / 08';
    const home = byId('home');
    home.href = (en ? '../../en.html' : '../../') + '#' + homeTarget(projects[current][0]);
    home.setAttribute('aria-label',t('Voltar ao portfólio','Back to portfolio'));
    home.querySelector('.long').textContent = home.getAttribute('aria-label');
    home.querySelector('.short').textContent = t('Portfólio','Portfolio');
    for (const [id,delta,action] of [['prev',-1,t('Projeto anterior','Previous project')],['next',1,t('Próximo projeto','Next project')]]) {
      const [slug,name] = projects[(current + delta + projects.length) % projects.length];
      const link = byId(id);
      link.href = url(slug);
      link.title = action + ' · ' + name;
      link.setAttribute('aria-label',link.title);
      link.querySelector('span').textContent = name;
    }
  }
  const html = document.documentElement;
  // Preserve old shared links, including experiment parameters and fragments.
  if (!onSite) {
    const route = new URL(location.href);
    let legacy = route.searchParams.get('lang');
    // Unqualified directory links may still follow a saved language preference.
    if (!legacy && route.pathname.endsWith('/') && ['aftertaste','babel'].includes(host.dataset.demo)) {
      try { legacy = localStorage.getItem(host.dataset.demo + '-lang'); } catch {}
    }
    if (legacy === 'en' || legacy === 'pt') {
      route.searchParams.delete('lang');
      route.pathname = new URL(legacy === 'en' ? 'en.html' : 'index.html', route).pathname;
      if (!html.lang.startsWith(legacy)) {
        location.replace(route.href);
        return;
      }
      history.replaceState(history.state, '', route);
    }
  }
  render(html.lang);
  if (!onSite) {
    // Same-document switches retain the running experiment and its URL parameters.
    function syncLocale() {
      render(html.lang);
      const en = html.lang.startsWith('en');
      const locale = document.querySelector('meta[property="og:locale"]');
      if (!locale || locale.content === (en ? 'en_US' : 'pt_BR')) return;
      const q = s => document.head.querySelector(s);
      const url = q('link[hreflang="' + (en ? 'en' : 'pt-BR') + '"]').href;
      q('link[rel="canonical"]').href = url;
      q('meta[property="og:url"]').content = url;
      const alternate = q('meta[property="og:locale:alternate"]');
      alternate.content = locale.content;
      locale.content = en ? 'en_US' : 'pt_BR';
      for (const [kind, field] of [['description','description'],['imageAlt','image:alt']]) {
        const og = q('meta[property="og:' + field + '"]');
        const value = alternate.dataset[kind];
        alternate.dataset[kind] = og.content;
        og.content = value;
        q('meta[name="twitter:' + field + '"]').content = value;
        if (kind === 'description') q('meta[name="description"]').content = value;
      }
    }
    new MutationObserver(syncLocale).observe(html,{attributes:true,attributeFilter:['lang']});
  }
})();
