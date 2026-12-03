(()=>{'use strict';
const items=[
 {name:'one',id:1},{name:'two',id:2},{name:'three',id:3},{name:'four',id:4},{name:'five',id:5}
];
let visible=!document.hidden;
function lastLayer(value){return (value||'').split(',').pop().trim()}
function frac(token,axis){token=(token||'center').toLowerCase();if(token==='center')return .5;if(token==='left'||token==='top')return 0;if(token==='right'||token==='bottom')return 1;const n=parseFloat(token);return token.includes('%')&&Number.isFinite(n)?n/100:.5}
function layerPosition(value){const p=lastLayer(value).split(/\s+/);if(p.length===1){if(p[0]==='top'||p[0]==='bottom')return{x:.5,y:frac(p[0],'y')};return{x:frac(p[0],'x'),y:.5}}
 return{x:frac(p[0],'x'),y:frac(p[1],'y')}}
function getSceneMap(image,img){
 const box=image.getBoundingClientRect(),W=img.naturalWidth,H=img.naturalHeight;
 if(!box.width||!box.height||!W||!H)return null;
 const style=getComputedStyle(image),size=lastLayer(style.backgroundSize),parts=size.split(/\s+/),bw=box.width,bh=box.height;
 let rw=W,rh=H;
 if(size==='cover'||size==='contain'){
  const scale=size==='cover'?Math.max(bw/W,bh/H):Math.min(bw/W,bh/H);rw=W*scale;rh=H*scale;
 }else if(parts.length===1){
  const a=parts[0];if(a.endsWith('%'))rw=bw*parseFloat(a)/100;else if(a!=='auto')rw=parseFloat(a)||W;
  rh=rw*H/W;
 }else{
  const a=parts[0],b=parts[1];
  if(a==='auto'&&b==='auto'){rw=W;rh=H}
  else if(a==='auto'){rh=b.endsWith('%')?bh*parseFloat(b)/100:(parseFloat(b)||H);rw=rh*W/H}
  else if(b==='auto'){rw=a.endsWith('%')?bw*parseFloat(a)/100:(parseFloat(a)||W);rh=rw*H/W}
  else{rw=a.endsWith('%')?bw*parseFloat(a)/100:(parseFloat(a)||W);rh=b.endsWith('%')?bh*parseFloat(b)/100:(parseFloat(b)||H)}
 }
 const pos=layerPosition(style.backgroundPosition),ox=(bw-rw)*pos.x,oy=(bh-rh)*pos.y;
 const sx=Math.max(0,-ox)/(rw/W),sy=Math.max(0,-oy)/(rh/H);
 const ex=Math.min(W,(bw-ox)/(rw/W)),ey=Math.min(H,(bh-oy)/(rh/H));
 if(ex<=sx||ey<=sy)return null;
 const dx=(ox+sx*(rw/W))/bw*384,dy=(oy+sy*(rh/H))/bh*216;
 const dw=(ex-sx)*(rw/W)/bw*384,dh=(ey-sy)*(rh/H)/bh*216;
 return{sx,sy,sw:ex-sx,sh:ey-sy,dx,dy,dw,dh,W,H};
}
for(const item of items){
 const art=document.querySelector('.art-'+item.name);if(!art)continue;
 const canvas=document.createElement('canvas');canvas.className='painted-water-flow';canvas.setAttribute('aria-hidden','true');canvas.width=384;canvas.height=216;art.insertAdjacentElement('afterend',canvas);
 const ctx=canvas.getContext('2d',{alpha:true}),tile=document.createElement('canvas');tile.width=384;tile.height=216;const tc=tile.getContext('2d');
 const maskCanvas=document.createElement('canvas');maskCanvas.width=384;maskCanvas.height=216;const mc=maskCanvas.getContext('2d',{willReadFrequently:true});
 const mask=new Image();mask.src=`/assets/follow-the-spark/water-mask-0${item.id}.png`;
 const source=window.__daSceneImages||(window.__daSceneImages=[]);let img=source[item.id];if(!img){img=new Image();img.src=`/assets/follow-the-spark/anime-scene-0${item.id}.webp`;source[item.id]=img}
 let shown=false,raf=0,last=0;
 const observer=new IntersectionObserver(entries=>{shown=entries[0].isIntersecting;if(shown)start();else if(raf){cancelAnimationFrame(raf);raf=0}},{rootMargin:'100px'});observer.observe(art);
 function paint(t){raf=0;if(!shown||!visible)return;if(t-last>=110){last=t;ctx.clearRect(0,0,384,216);tc.clearRect(0,0,384,216);mc.clearRect(0,0,384,216);
  if(img.complete&&img.naturalWidth&&mask.complete&&mask.naturalWidth){const map=getSceneMap(art,img);if(map){
   tc.drawImage(img,map.sx,map.sy,map.sw,map.sh,map.dx,map.dy,map.dw,map.dh);
   const mx=map.sx/map.W*mask.naturalWidth,my=map.sy/map.H*mask.naturalHeight,mw=map.sw/map.W*mask.naturalWidth,mh=map.sh/map.H*mask.naturalHeight;
   mc.drawImage(mask,mx,my,mw,mh,map.dx,map.dy,map.dw,map.dh);
   const pixels=mc.getImageData(0,0,384,216),d=pixels.data;for(let i=0;i<d.length;i+=4){const a=d[i];d[i]=d[i+1]=d[i+2]=255;d[i+3]=a}mc.putImageData(pixels,0,0);
   const shift=(t*.009+item.id*23)%216;ctx.drawImage(tile,0,shift);ctx.drawImage(tile,0,shift-216);
   ctx.globalCompositeOperation='destination-in';ctx.drawImage(maskCanvas,0,0);ctx.globalCompositeOperation='source-over';
  }}
 }raf=requestAnimationFrame(paint)}
 function start(){if(shown&&visible&&!raf)raf=requestAnimationFrame(paint)}
}
document.addEventListener('visibilitychange',()=>{visible=!document.hidden;for(const c of document.querySelectorAll('.painted-water-flow')){if(!visible)c.style.willChange='auto'}});
})();
