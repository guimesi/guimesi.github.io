(function(){
 const host=document.currentScript.parentElement;
 const root=host.attachShadow({mode:'open'});
 const name=host.dataset.demo;

 root.innerHTML='<style>:host{display:block;background:#0c0d13;border-bottom:1px solid #ffffff20;position:relative;z-index:2;color:#e7e7ec;font:500 14px/1.3 system-ui,sans-serif}.strip{max-width:1320px;padding:0 5%;height:41px;display:flex;align-items:center;justify-content:space-between;margin:auto;box-sizing:border-box}a{display:flex;align-items:center;gap:13px;text-decoration:none;color:inherit}a:hover{color:#bdaaff}img{width:36px}a#home{font-size:13px;color:#c0bed0}a#home:hover{color:white}a:focus-visible{outline:2px solid #baabff;outline-offset:4px}</style><div class="strip"><a id="home"><img alt="GO" src="../../assets/go.svg"><span></span></a></div>';
 function refresh(initial=false){
  const lang=(initial?new URL(location.href).searchParams.get('lang'):document.documentElement.lang)||'pt';
  const en=lang.startsWith('en');
  const home=root.querySelector('#home');
  home.href=(en?'../../en.html':'../../')+'#lab';
  home.querySelector('span').textContent=en?'Back to portfolio':'Voltar ao portfólio';
 }
 refresh(true);
 new MutationObserver(()=>refresh()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();