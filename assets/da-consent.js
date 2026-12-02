/* Dreaming Anime privacy preferences, v1 */
(function(){
  'use strict';
  var KEY='dreaming-anime-privacy-v1', state=null, panel, entry, pending='';
  try { var saved=JSON.parse(localStorage.getItem(KEY)||'null'); if(saved&&saved.version===1&&typeof saved.video==='boolean'&&typeof saved.agenton==='boolean') state=saved; } catch(e){}
  function allows(k){return !!(state&&state[k]===true);}
  function showSettings(reason){ pending=reason||''; render(); }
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
  function render(){
    if(!panel)return;
    panel.querySelector('.da-consent-note').textContent=pending==='video'?'To play embedded videos, accept optional services.':'';
    panel.hidden=false;
  }
  function init(){
    var css=document.createElement('style');css.textContent='[data-da-video-src]{display:none!important}.da-consent-video-placeholder{box-sizing:border-box;width:100%;min-height:160px;aspect-ratio:16/9;background:#17121b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;font:15px/1.4 system-ui,sans-serif}.da-consent-video-absolute{position:absolute;inset:0;height:100%;min-height:0}.da-consent-panel{position:fixed;z-index:2147483000;left:16px;bottom:16px;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;background:#19151c;color:#fff;border:1px solid #91542c;border-radius:14px;box-shadow:0 10px 30px #0008;padding:19px;font:14px/1.5 system-ui,sans-serif}.da-consent-panel[hidden],.da-consent-panel [hidden]{display:none!important}.da-consent-panel h2{font:700 18px/1.3 system-ui,sans-serif;color:#fff;margin:0 0 8px}.da-consent-panel p{margin:0 0 12px;color:#eee}.da-consent-panel a{color:#ffc188;text-decoration:underline}.da-consent-actions{display:flex;flex-wrap:wrap;gap:8px}.da-consent-panel button,.da-consent-video-placeholder button{border:1px solid #e5ab7b;border-radius:7px;color:#fff;background:#572f1d;min-height:42px;padding:8px 13px;cursor:pointer;font:600 14px system-ui,sans-serif}.da-consent-panel button:focus-visible,.da-consent-video-placeholder button:focus-visible,.da-consent-open:focus-visible{outline:3px solid #ffb370;outline-offset:3px}.da-consent-details{border-top:1px solid #ffffff3b;margin:14px 0;padding-top:12px}.da-consent-details label{display:flex;gap:10px;align-items:flex-start;margin:12px 0}.da-consent-details input{margin-top:4px;accent-color:#e88742;width:18px;height:18px;flex:none}.da-consent-details small{display:block;color:#ddd;font-size:12px}.da-consent-open{background:transparent;border:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;padding:8px}.da-consent-note:empty{display:none}';document.head.appendChild(css);
    panel=document.createElement('section');panel.className='da-consent-panel';panel.setAttribute('aria-label','Privacy preferences');panel.hidden=true;
    panel.innerHTML='<h2>Privacy choices</h2><p>Allow optional embedded videos and the Agenton integration? These services may use cookies or similar technology. You can browse either way.</p><p class="da-consent-note" role="status"></p><p><a href="/legal/privacy/">Privacy policy</a></p><div class="da-consent-actions"></div>';
    document.body.appendChild(panel);
    var actions=panel.querySelector('.da-consent-actions');actions.append(button('Accept',function(){save(true,true);}),button('Reject',function(){save(false,false);}));
    entry=button('Privacy settings',function(){showSettings();});entry.className='da-consent-open';var footer=document.querySelector('footer');if(footer)footer.appendChild(entry);else document.body.appendChild(entry);
    placeholders();enable();if(!state)render();
  }
  window.addEventListener('click',function(e){
    if(allows('video')||!e.target.closest)return;
    var trigger=e.target.closest('.play-video,button.music-preview,#anime-music-toggle,.music-play,.music-fab');
    if(trigger){e.preventDefault();e.stopImmediatePropagation();showSettings('video');}
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
