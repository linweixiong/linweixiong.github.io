/* Motion is applied to the photographed object, inside a bounded part of its
   own painting. Fixed edges keep a turning wrist or a shaking tube attached. */
(() => {
  "use strict";
  const width=600,height=300,duration=3.4;
  const folder=chapter=>({"ind-tamil":"IND-TN","ind-punjab":"IND-PB"})[chapter.key]||chapter.iso;
  function shot(view){
    const found=globalThis.WorldChapters?.beat(view);
    if(!found)return null;
    const {chapter,phase}=found,original=folder(chapter);
    const cast=globalThis.WorldCast?.[original]?.[view.state?.sex];
    const alternate=cast?.phases.includes(phase);
    const place=alternate?cast.folder:original,base="world-moments/"+place+"/";
    const poses=alternate?(cast.actions.includes(phase)?[phase+"Start",phase+"Mid",phase]:[phase]):(globalThis.WorldPoses?.[place]?.[phase]||[phase]);
    return {place,original,phase,final:base+phase,frames:poses.map(p=>base+p)};
  }
  const bound=n=>Math.min(1,Math.max(0,n));
  const ease=n=>{n=bound(n);return n*n*(3-2*n)};
  function amount(style,clock) {
    const t=bound((clock-.16)/2.55);
    if(style==="shake")return Math.sin(t*Math.PI*7)*Math.sin(t*Math.PI);
    if(style==="twice")return Math.sin(t*Math.PI*2)**2;
    if(style==="lift")return t<.46?ease(t/.46):t<.66?1:1-ease((t-.66)/.34);
    if(style==="settle")return 1-ease(t/.92);
    return Math.sin(Math.PI*t)**2;
  }
  let buffer;
  function localAction(ctx,gesture,t) {
    const [px,py,pw,ph,dx,dy,style,delay=0]=gesture,progress=amount(style,t-delay);
    if(Math.abs(progress)<.012)return;
    const cx=Math.round(px*width/100),cy=Math.round(py*height/100);
    const x0=Math.max(0,cx-Math.round(pw*width/100)),x1=Math.min(width,cx+Math.round(pw*width/100));
    const y0=Math.max(0,cy-Math.round(ph*height/100)),y1=Math.min(height,cy+Math.round(ph*height/100));
    if(x1-x0<8||y1-y0<8)return;
    if(!buffer){buffer=document.createElement("canvas");buffer.width=width;buffer.height=height;}
    const b=buffer.getContext("2d");b.imageSmoothingEnabled=false;
    const copy=()=>b.drawImage(ctx.canvas,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);
    const left=Math.round(x0+(x1-x0)*.34),right=Math.round(x0+(x1-x0)*.66);
    const top=Math.round(y0+(y1-y0)*.34),bottom=Math.round(y0+(y1-y0)*.66);
    const band=(p,lo,hi)=>ease(1-Math.abs((2*p-lo-hi)/(hi-lo)));
    if(dx){
      copy();
      for(let y=y0;y<y1;y+=3){
        const h=Math.min(3,y1-y),shift=Math.round(dx*progress*band(y+h/2,y0,y1));
        if(!shift)continue;
        ctx.drawImage(buffer,x0,y,left-x0,h,x0,y,left-x0+shift,h);
        ctx.drawImage(buffer,left,y,right-left,h,left+shift,y,right-left,h);
        ctx.drawImage(buffer,right,y,x1-right,h,right+shift,y,x1-right-shift,h);
      }
    }
    if(dy){
      copy();
      for(let x=x0;x<x1;x+=3){
        const w=Math.min(3,x1-x),shift=Math.round(dy*progress*band(x+w/2,x0,x1));
        if(!shift)continue;
        ctx.drawImage(buffer,x,y0,w,top-y0,x,y0,w,top-y0+shift);
        ctx.drawImage(buffer,x,top,w,bottom-top,x,top+shift,w,bottom-top);
        ctx.drawImage(buffer,x,bottom,w,y1-bottom,x,bottom+shift,w,y1-bottom-shift);
      }
    }
  }
  function paint(ctx,shot,t,still,resource){
    const frames=shot.frames;
    const i=still?frames.length-1:Math.min(frames.length-1,Math.floor(t/.72));
    const key=still?shot.final:frames[i];
    ctx.drawImage(resource(key),0,0,width,height);
    const directions=globalThis.WorldDirection?.[shot.place]||globalThis.WorldDirection?.[shot.original];
    if(!still && key===shot.final && directions){
      const localTime=t-(frames.length-1)*.72;
      for(const cue of directions[shot.phase]||[])localAction(ctx,cue,localTime);
      const focus=directions.camera?.[shot.phase];
      if(focus){
        const [x,y,scale]=focus,zoom=1+(scale-1)*ease((localTime-.26)/1.85);
        if(zoom>1.001){
          if(!buffer){buffer=document.createElement("canvas");buffer.width=width;buffer.height=height;}
          buffer.getContext("2d").drawImage(ctx.canvas,0,0);
          const w=width/zoom,h=height/zoom;
          ctx.drawImage(buffer,(width-w)*x/100,(height-h)*y/100,w,h,0,0,width,height);
        }
      }
    }
    return key;
  }
  globalThis.WorldMotion=Object.freeze({folder,shot,paint,duration});
})();
