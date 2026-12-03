(()=>{'use strict';
const items=['one','two','three','four','five'];let visible=!document.hidden;
for(let index=0;index<items.length;index++){
 const art=document.querySelector('.art-'+items[index]);if(!art)continue;
 const canvas=document.createElement('canvas');canvas.className='painted-water-flow';canvas.setAttribute('aria-hidden','true');canvas.width=384;canvas.height=216;art.insertAdjacentElement('afterend',canvas);
 const c=canvas.getContext('2d'),water=document.createElement('canvas'),maskBuffer=document.createElement('canvas');water.width=maskBuffer.width=384;water.height=maskBuffer.height=216;
 const wc=water.getContext('2d'),mc=maskBuffer.getContext('2d',{willReadFrequently:true});
 const img=new Image(),mask=new Image();img.src=`/assets/follow-the-spark/anime-scene-0${index+1}.webp`;mask.src=`/assets/follow-the-spark/water-mask-0${index+1}.png`;
 let shown=false,raf=0,last=0;
 const observer=new IntersectionObserver(entries=>{shown=entries[0].isIntersecting;if(shown)start();else if(raf){cancelAnimationFrame(raf);raf=0}},{rootMargin:'100px'});observer.observe(art);
 function start(){if(shown&&visible&&!raf)raf=requestAnimationFrame(paint)}
 function paint(time){raf=0;if(!shown||!visible)return;if(time-last>=110){last=time;
  if(img.complete&&img.naturalWidth&&mask.complete&&mask.naturalWidth){
   const box=art.getBoundingClientRect();if(box.width&&box.height){
    const tilePx=box.width*img.naturalHeight/img.naturalWidth;
    const tileH=tilePx/box.height*216;
    // Both the image and the grayscale waterfall mask use the same full-width, vertically centered tile geometry.
    const origin=(216-tileH)/2,shift=(time*.009+(index+1)*23)%tileH;
    wc.clearRect(0,0,384,216);mc.clearRect(0,0,384,216);c.clearRect(0,0,384,216);
    const repeat=index<4;
    const first=repeat?Math.floor((0-origin)/tileH)-1:0,lastTile=repeat?Math.ceil((216-origin)/tileH)+1:0;
    for(let k=first;k<=lastTile;k++){
     const y=origin+k*tileH;
     wc.drawImage(img,0,y+shift,384,tileH);wc.drawImage(img,0,y+shift-tileH,384,tileH);
     mc.drawImage(mask,0,y,384,tileH);
    }
    const pixels=mc.getImageData(0,0,384,216),p=pixels.data;
    for(let i=0;i<p.length;i+=4){const a=p[i];p[i]=p[i+1]=p[i+2]=255;p[i+3]=a}mc.putImageData(pixels,0,0);
    wc.globalCompositeOperation='destination-in';wc.drawImage(maskBuffer,0,0);wc.globalCompositeOperation='source-over';c.drawImage(water,0,0);
   }
  }
 }raf=requestAnimationFrame(paint)}
 document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(visible)start();else if(raf){cancelAnimationFrame(raf);raf=0}});
}
})();
