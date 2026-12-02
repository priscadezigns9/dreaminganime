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
  var desktopLinks='<a href="/">Home</a><a href="/review/">Reviews</a><a href="/blog/">Blog</a><a href="/news/">News</a><details class="da-products"><summary>Products</summary><div class="da-products-dropdown"><a href="/dreamers-collection/">Collection</a><a href="/quiz/">Quiz</a><a href="/wallpapers/">Wallpapers</a></div></details><a href="/music/">Music</a><a href="/manga/">Manga</a><a href="https://www.reddit.com/r/anime/" rel="noopener noreferrer" target="_blank">Community</a><a href="/shop/">Shop</a>';
  var mobileLinks='<a href="/">Home</a><a href="/review/">Reviews</a><a href="/blog/">Blog</a><a href="/news/">News</a><details class="da-mobile-products"><summary>Products</summary><a href="/dreamers-collection/">Collection</a><a href="/quiz/">Quiz</a><a href="/wallpapers/">Wallpapers</a></details><a href="/music/">Music</a><a href="/manga/">Manga</a><a href="https://www.reddit.com/r/anime/" rel="noopener noreferrer" target="_blank">Community</a><a href="/shop/">Shop</a>';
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

/* Dreaming Anime privacy preferences, v1 */
(function(){
  'use strict';
  var KEY='dreaming-anime-privacy-v1', state=null, panel, details, videoSwitch, chatSwitch, entry, pending='';
  try { var saved=JSON.parse(localStorage.getItem(KEY)||'null'); if(saved&&saved.version===1&&typeof saved.video==='boolean'&&typeof saved.agenton==='boolean') state=saved; } catch(e){}
  function allows(k){return !!(state&&state[k]===true);}
  function showSettings(reason){ pending=reason||''; render(true); }
  window.DAConsent={allows:allows,open:showSettings};
  function button(text,fn){var b=document.createElement('button');b.type='button';b.textContent=text;b.addEventListener('click',fn);return b;}
  function save(v,a){
    var reload=!!(state&&((state.video&&!v)||(state.agenton&&!a)));
    state={version:1,video:v,agenton:a};try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
    panel.hidden=true;
    if(reload){location.reload();return;}
    enable();
  }
  function activateFrames(){
    document.querySelectorAll('iframe[data-da-video-src]').forEach(function(f){
      if(!allows('video'))return;
      var holder=f.previousElementSibling;if(holder&&holder.classList.contains('da-consent-video-placeholder'))holder.remove();
      var url=f.getAttribute('data-da-video-src');f.removeAttribute('data-da-video-src');f.src=url;
    });
  }
  function placeholders(){
    document.querySelectorAll('iframe[data-da-video-src]').forEach(function(f){
      if(f.previousElementSibling&&f.previousElementSibling.classList.contains('da-consent-video-placeholder'))return;
      var box=document.createElement('div');box.className='da-consent-video-placeholder';
      if(getComputedStyle(f).position==='absolute')box.classList.add('da-consent-video-absolute');
      var title=document.createElement('span');title.textContent='Video is off until you allow embedded videos.';
      var b=button('Video settings',function(){showSettings('video');});
      box.append(title,b);f.before(box);
    });
  }
  function enable(){
    activateFrames();
    if(allows('agenton'))document.querySelectorAll('script[data-da-agenton-src]').forEach(function(old){
      var s=document.createElement('script');s.async=true;s.src=old.getAttribute('data-da-agenton-src');
      var id=old.getAttribute('data-agent-id');if(id)s.setAttribute('data-agent-id',id);
      old.removeAttribute('data-da-agenton-src');old.after(s);
    });
  }
  function render(showDetails){
    if(!panel)return;
    details.hidden=!showDetails;
    videoSwitch.checked=allows('video');chatSwitch.checked=allows('agenton');
    panel.querySelector('.da-consent-note').textContent=pending==='video'?'To play embedded videos here, enable embedded video services in Settings.':'';
    panel.hidden=false;
    if(showDetails)videoSwitch.focus();
  }
  function init(){
    var css=document.createElement('style');css.textContent='[data-da-video-src]{display:none!important}.da-consent-video-placeholder{box-sizing:border-box;width:100%;min-height:160px;aspect-ratio:16/9;background:#17121b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;font:15px/1.4 system-ui,sans-serif}.da-consent-video-absolute{position:absolute;inset:0;height:100%;min-height:0}.da-consent-panel{position:fixed;z-index:2147483000;left:16px;bottom:16px;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;background:#19151c;color:#fff;border:1px solid #91542c;border-radius:14px;box-shadow:0 10px 30px #0008;padding:19px;font:14px/1.5 system-ui,sans-serif}.da-consent-panel[hidden],.da-consent-panel [hidden]{display:none!important}.da-consent-panel h2{font:700 18px/1.3 system-ui,sans-serif;color:#fff;margin:0 0 8px}.da-consent-panel p{margin:0 0 12px;color:#eee}.da-consent-panel a{color:#ffc188;text-decoration:underline}.da-consent-actions{display:flex;flex-wrap:wrap;gap:8px}.da-consent-panel button,.da-consent-video-placeholder button{border:1px solid #e5ab7b;border-radius:7px;color:#fff;background:#572f1d;min-height:42px;padding:8px 13px;cursor:pointer;font:600 14px system-ui,sans-serif}.da-consent-panel button:focus-visible,.da-consent-video-placeholder button:focus-visible,.da-consent-open:focus-visible{outline:3px solid #ffb370;outline-offset:3px}.da-consent-details{border-top:1px solid #ffffff3b;margin:14px 0;padding-top:12px}.da-consent-details label{display:flex;gap:10px;align-items:flex-start;margin:12px 0}.da-consent-details input{margin-top:4px;accent-color:#e88742;width:18px;height:18px;flex:none}.da-consent-details small{display:block;color:#ddd;font-size:12px}.da-consent-open{background:transparent;border:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;padding:8px}.da-consent-note:empty{display:none}';document.head.appendChild(css);
    panel=document.createElement('section');panel.className='da-consent-panel';panel.setAttribute('aria-label','Privacy preferences');panel.hidden=true;
    panel.innerHTML='<h2>Privacy preferences</h2><p>Choose whether to enable embedded videos and the optional Agenton integration. These services may use cookies or similar technology. Your choice won’t prevent you from browsing.</p><p class="da-consent-note" role="status"></p><p><a href="/legal/privacy/">Privacy policy</a></p><div class="da-consent-actions"></div><div class="da-consent-details" hidden><p>Necessary storage remembers your preferences and supports features you choose to use.</p><label><input type="checkbox" data-da-choice="video"><span>Embedded video services<small>Enables YouTube and other video players on the site. Their providers may receive information about your visit.</small></span></label><label><input type="checkbox" data-da-choice="agenton"><span>Agenton integration<small>Allows the external Agenton script on pages where it is installed.</small></span></label><div class="da-consent-save"></div></div>';
    document.body.appendChild(panel);details=panel.querySelector('.da-consent-details');videoSwitch=panel.querySelector('[data-da-choice="video"]');chatSwitch=panel.querySelector('[data-da-choice="agenton"]');
    var actions=panel.querySelector('.da-consent-actions');actions.append(button('Accept optional',function(){save(true,true);}),button('Reject optional',function(){save(false,false);}),button('Settings',function(){render(true);}));panel.querySelector('.da-consent-save').append(button('Save choices',function(){save(videoSwitch.checked,chatSwitch.checked);}));
    entry=button('Privacy settings',function(){showSettings();});entry.className='da-consent-open';var footer=document.querySelector('footer');if(footer)footer.appendChild(entry);else document.body.appendChild(entry);
    placeholders();enable();if(!state)render(false);
  }
  window.addEventListener('click',function(e){
    if(allows('video')||!e.target.closest)return;
    var trigger=e.target.closest('.play-video,button.music-preview,#anime-music-toggle,.music-play,.music-fab');
    if(trigger){e.preventDefault();e.stopImmediatePropagation();showSettings('video');}
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
