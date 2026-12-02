(function(){
  'use strict';
  var d=document, root=d.documentElement;
  function svg(path, extra){return '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" '+(extra||'')+'>'+path+'</svg>';}
  var socials=[
    ['Facebook','https://www.facebook.com/dreaminganime9/',svg('<path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v2H7v3.1h2.8v8h3.6z" fill="currentColor"></path>')],
    ['Instagram','https://www.instagram.com/dreaming_anime9/',svg('<rect fill="none" height="17.6" rx="5.1" stroke="currentColor" stroke-width="2" width="17.6" x="3.2" y="3.2"></rect><circle cx="12" cy="12" fill="none" r="4.1" stroke="currentColor" stroke-width="2"></circle><circle cx="17.7" cy="6.5" fill="currentColor" r="1.2"></circle>')],
    ['Threads','https://threads.net/@dreaminganime2026',svg('<path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"></path>')],
    ['TikTok','https://www.tiktok.com/@dreaminganime9',svg('<path d="M19.6 7.1a6.3 6.3 0 0 1-3.9-1.4v8.2a5.8 5.8 0 1 1-5-5.7v3.2a2.7 2.7 0 1 0 1.9 2.6V2.6h3.2c.2 2.3 1.6 4 3.8 4.4v.1z" fill="currentColor"></path>')],
    ['Redbubble','https://dreaminganime9.redbubble.com',svg('<path d="M5 8h14l-1 12H6L5 8zm4 0V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>')]
  ];
  var desktopLinks='<a href="/">Home</a><a href="/review/">Reviews</a><a href="/blog/">Blog</a><details class="da-products"><summary>Products</summary><div class="da-products-dropdown"><a href="/dreamers-collection/">Collection</a><a href="/quiz/">Quiz</a><a href="/wallpapers/">Wallpapers</a></div></details><a href="/music/">Music</a><a href="/manga/">Manga</a><a href="https://www.reddit.com/r/anime/" rel="noopener noreferrer" target="_blank">Community</a><a href="/shop/">Shop</a>';
  var mobileLinks='<a href="/">Home</a><a href="/review/">Reviews</a><a href="/blog/">Blog</a><details class="da-mobile-products"><summary>Products</summary><a href="/dreamers-collection/">Collection</a><a href="/quiz/">Quiz</a><a href="/wallpapers/">Wallpapers</a></details><a href="/music/">Music</a><a href="/manga/">Manga</a><a href="https://www.reddit.com/r/anime/" rel="noopener noreferrer" target="_blank">Community</a><a href="/shop/">Shop</a>';
  function isOldTopNav(el){
    if(el.tagName==='NAV') return true;
    if(el.tagName!=='HEADER') return false;
    var c=el.classList;
    if(['nav','top','topbar','site-nav','manga-shared-nav','global-home-nav'].some(function(x){return c.contains(x);})) return true;
    return !el.querySelector('h1,h2,h3') && !!el.querySelector(':scope > a, :scope > nav');
  }
  function install(){
    if(!d.body){root.classList.remove('da-nav-pending');return;}
    var old=Array.from(d.body.children).filter(isOldTopNav);
    var icons=socials.map(function(s){return '<a class="da-social-link" aria-label="Dreaming Anime on '+s[0]+'" href="'+s[1]+'" rel="noopener noreferrer" target="_blank">'+s[2]+'</a>';}).join('');
    var header=d.createElement('header');
    header.className='da-site-nav';header.setAttribute('aria-label','Dreaming Anime site header');
    header.innerHTML='<div class="da-brand-social"><a class="da-brand" href="/" aria-label="Dreaming Anime home"><img alt="Dreaming Anime" src="/logos/dreaming-anime-logo-round.png"></a><div class="da-socials" aria-label="Dreaming Anime social media">'+icons+'</div></div><nav class="da-navlinks" aria-label="Main navigation">'+desktopLinks+'</nav><button class="da-menu-toggle" type="button" aria-expanded="false" aria-controls="da-mobile-menu" aria-label="Open menu">Menu ☰</button><nav class="da-mobile-menu" id="da-mobile-menu" aria-label="Mobile navigation" hidden>'+mobileLinks+'</nav>';
    old.forEach(function(el){el.remove();});
    d.body.insertBefore(header,d.body.firstChild);
    var btn=header.querySelector('.da-menu-toggle'), menu=header.querySelector('.da-mobile-menu');
    btn.addEventListener('click',function(){var open=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!open));btn.setAttribute('aria-label',open?'Open menu':'Close menu');menu.hidden=open;});
    header.addEventListener('click',function(e){if(e.target.closest('a')){menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');header.querySelectorAll('details[open]').forEach(function(x){x.open=false;});}});
    d.addEventListener('click',function(e){if(!header.contains(e.target)){menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}});
    root.classList.remove('da-nav-pending');
  }
  if(d.readyState==='loading') d.addEventListener('DOMContentLoaded',install,{once:true}); else install();
})();
