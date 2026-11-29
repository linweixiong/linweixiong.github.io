/* Actors and props for a child's life in a southwestern Nigerian family.
   The stage is painted at 300 × 150 before the final nearest-neighbour blit. */
(() => {
  "use strict";
  const W=300,H=150;
  let layer;
  const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
  const mix=(a,b,k)=>a+(b-a)*k;
  const ease=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u);};
  const wave=x=>(Math.sin(x)+1)/2;
  function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h));}
  function poly(g,c,...p){g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill();}
  function line(g,c,w,...p){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke();}
  function oval(g,c,x,y,rx,ry){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.3,rx),Math.max(.3,ry),0,0,2*Math.PI);g.fill();}
  const out="#302334",wood="#945b35",glow="#dda666";
  const palettes={
    aunt:["#672f30","#a35b40","#d28c61","#a04738","#dc7947","#f5b365","#353f5c","#566480"],
    hero:["#542e30","#965a43","#d4946d","#176f75","#349b96","#8ac6ad","#4f4264","#80627e"],
    sister:["#4c292d","#86503c","#c48559","#624c84","#9a729c","#ddb29f","#313c5e","#53688b"],
    cousin:["#593237","#9f614b","#d99064","#b55b37","#e59b4b","#ffe1a0","#403b53","#68516a"],
    guest:["#593431","#91533b","#bd7c51","#54677b","#73949c","#a4c1b4","#524344","#78645b"],
    vendor:["#5b2f32","#995738","#ce8b56","#89503c","#be7850","#edb67a","#405a56","#688177"]
  };
  function setting(g,scene,api){
    const ix=scene==="stall"?1:scene==="room"?2:0;
    const img=api?.resource("nga-child/backdrops");
    if(img?.naturalWidth && img.complete){
      const ph=Math.floor(img.naturalHeight/3);
      g.drawImage(img,0,ix*ph,img.naturalWidth,ph,0,0,W,H);
      return;
    }
    // Draw the veranda immediately on a cold connection.
    const wall=ix===2?"#967659":ix===1?"#b78054":"#bd895e";
    rect(g,wall,0,0,W,H);rect(g,"#8f614b",0,85,W,65);rect(g,"#a97a52",0,108,W,42);
    poly(g,"#584356",0,0,300,0,300,12,0,30);rect(g,"#5f4546",176,21,45,72);
    rect(g,"#34383e",181,24,36,69);rect(g,"#806045",200,26,13,62);
    rect(g,"#5f574d",25,32,56,42);rect(g,"#31494d",28,34,49,37);
    for(let x=30;x<77;x+=9)rect(g,"#6c8377",x,35,2,34);
    poly(g,"#d2a571",0,93,125,86,89,108,0,131);
    for(let j=0;j<5;j++)line(g,"#ac805c",1,7+j*18,118-j*3,51+j*18,98-j*2);
    if(ix===1){for(let i=0;i<9;i++)poly(g,i%2?"#8d5148":"#cc925e",i*37,-1,i*37+37,-1,i*37+32,16,i*37-4,20);}
    if(ix===2){poly(g,"#9f8d61",10,134,132,109,239,124,100,150,8,150);for(let i=0;i<6;i++)line(g,"#baa076",1,30+i*15,134,88+i*15,122);}
  }
  function shadow(g,x,y,rx=12){oval(g,"rgba(44,32,45,.23)",x+2,y+1,rx,2.5);}
  function stool(g,x,y,w=19,h=13){
    rect(g,"#533a39",x-w/2+5,y-h,3,h-2);rect(g,"#533a39",x+w/2-8,y-h,3,h-2);
    rect(g,"#b07f50",x-w/2+2,y-h+2,3,h-1);rect(g,"#aa7546",x+w/2-5,y-h+2,3,h-1);
    rect(g,"#805836",x-w/2+5,y-h+5,w-10,2);
    rect(g,"#50343a",x-w/2,y-h-2,w,4);rect(g,"#cc965a",x-w/2+1,y-h-2,w-2,1);
  }
  function board(g,x,y,k=1){
    g.save();g.translate(x,y);g.scale(k,k);
    poly(g,"#432c31",-36,2,-31,-9,30,-9,36,2,34,7,-33,7);
    poly(g,"#be8650",-34,1,-30,-8,29,-8,34,1,32,4,-32,4);
    line(g,"#edb16c",1,-30,-7,28,-7);
    for(let j=0;j<2;j++)for(let i=0;i<6;i++){const xx=-24+i*9.6,yy=-4+j*5;oval(g,"#603f35",xx,yy,3.5,1.8);oval(g,"#432f32",xx,yy-.4,2.3,1);if((i+j)%3!==1)rect(g,"#dcbf85",xx-1,yy,1.5,1);}
    line(g,"#84512f",1,-27,5,27,5);g.restore();
  }
  function seed(g,x,y){oval(g,"#503b35",x+.4,y+.6,2.1,1.5);oval(g,"#efcf8b",x,y,1.7,1.05);}
  function proneChild(g,x,y,facing,palette,role,sex,t){
    const k=.78;g.save();g.translate(x,y);g.scale(facing*k,k);
    line(g,out,5,-23,6,-27,7,-31,8);line(g,palette[7],3.7,-23,6,-27,7,-31,8);
    line(g,palette[1],2.4,-31,8,-35,8);
    line(g,out,5.4,-23,8,-30,10,-37,10);line(g,palette[6],3.9,-23,8,-30,10,-37,10);
    oval(g,palette[1],-39.3,10.6,3.8,1.7);line(g,palette[2],.7,-40,9.9,-42,10.1);
    poly(g,palette[3],-7,0,-13,-2,-25,0,-31,5,-29,10,-19,11,-8,7);
    poly(g,palette[4],-9,0,-15,-1,-24,2,-27,5,-14,6,-8,5);
    line(g,palette[1],4,-12,5,-9,12,2,12);line(g,palette[2],1,-8,11,3,11);
    head(g,palette,role,sex,t,"smile");g.restore();
  }
  function cloth(g,x,y,w,h,k=0){
    const fold=Math.sin(k)*1.7;g.save();g.translate(Math.round(x),Math.round(y));
    const shape=[0,0,w*.28,1,w*.7,-1,w,-1,w-1,h-2,w*.74,h+fold,w*.45,h-1,w*.18,h+1,1,h-1];
    poly(g,"#293755",...shape);g.clip();
    poly(g,"#415789",1,1,w*.84,0,w*.7,h,w*.28,h,1,h-1);
    poly(g,"#536b9a",1,1,w*.33,0,w*.23,h,1,h);poly(g,"#303f67",w*.57,0,w*.66,0,w*.55,h,w*.48,h);
    for(let j=0;j<4;j++)for(let i=0;i<8;i++){
      if((i*3+j)%4===0)line(g,"#7482a3",.55,w*(i+.4)/8,h*(j+.4)/4,w*(i+.65)/8,h*(j+.22)/4);
    }
    line(g,"#63739a",.9,w*.06,2,w*.11,h*.47,w*.10,h-3);
    for(const [fx,fy,rr] of [[.21,.37,.16],[.51,.70,.105],[.80,.39,.118]]){
      const rx=Math.max(1,Math.min(w,h)*rr);oval(g,"#e1d5ac",w*fx,h*fy,rx+1,rx);oval(g,"#50618b",w*fx,h*fy,Math.max(.6,rx-1.25),Math.max(.6,rx-1.4));
    }
    line(g,"#a5abc0",1,1,h-3,w*.30,h-2,w*.74,h-4,w,h-4);g.restore();
  }
  // A two-link arm keeps the upper arm, forearm and palm joined in every pose.
  function arm(g,p,base,target,back=false,point=false){
    const [sx,sy]=base,dx=target[0]-sx,dy=target[1]-sy,dist=Math.hypot(dx,dy)||1;
    const len=Math.min(dist,32),ux=dx/dist,uy=dy/dist;
    const hx=sx+ux*len,hy=sy+uy*len;
    const bend=Math.sqrt(Math.max(0,16*16-len*len/4)),side=dx>=0?1:-1;
    const ex=sx+ux*len*.5-uy*bend*side,ey=sy+uy*len*.5+ux*bend*side;
    line(g,out,6.5,sx,sy,ex,ey,hx,hy);line(g,back?p[0]:p[1],4.9,sx,sy,ex,ey,hx,hy);
    line(g,back?p[3]:p[4],7.3,sx,sy,mix(sx,ex,.48),mix(sy,ey,.48));
    if(!back)line(g,p[2],1.3,ex+.5,ey-1,hx,hy-.8);
    oval(g,back?p[0]:p[1],hx,hy,3.25,2.55);
    if(point)line(g,p[2],1.6,hx,hy-1,hx+4.4,hy-1.2);
    else if(!back)rect(g,p[2],hx,hy-1.7,2,1);
    return [hx,hy];
  }
  function head(g,p,role,sex,time,mood,baby=false){
    const blink=mood==="sleep"||Math.floor(time*6+3)%29===0;
    const hair="#302633",shine="#4b3942";
    const outline=[-9,-12,-4,-15,4,-15,9,-12,10,-6,9.8,-1.6,11.3,1,8.7,2.1,8.6,6,5,9,-1,9.7,-6,6,-8,1,-10,-3];
    poly(g,out,...outline);
    poly(g,p[1],-8,-10,-2,-13,5,-13,9,-10,10,-4,9,-1,11,1,8,2,8,6,4,8,-1,8,-7,3);
    poly(g,p[2],5,-10,8,-9,8.6,-5,7.7,-4,6.4,-7,3,-8);
    poly(g,p[2],6.6,-1.4,8.5,-1,10.3,.7,7.6,1.1);
    poly(g,p[0],-7,0,-4,1,-3,5,1,7.7,5,7,2,9,-3,7.8,-6,5);
    line(g,p[2],.8,3.8,.7,2.1,1.8);
    if(role==="aunt"||role==="vendor"){
      poly(g,role==="aunt"?"#415178":"#955342",-11,-2,-12,-8,-10,-15,-6,-17,-3,-20,3,-17,7,-17,11,-12,11,-8,5,-9,-1,-8,-6,-3);
      line(g,role==="aunt"?"#8195a5":"#ddb07b",1.8,-10,-9,-4,-13,2,-14,8,-12);
      poly(g,role==="aunt"?"#566886":"#b98552",-9,-14,-13,-18,-9,-20,-4,-16,0,-15,-5,-14);
    }else{
      poly(g,hair,-10,-1,-11,-7,-10,-12,-7,-15,-5,-16,1,-16,3,-17,7,-15,9,-13,11,-10,9,-7,4,-9,1,-8,-3,-8,-4,-4,-7,-4,-7,1);
      line(g,shine,1.7,-8,-11,-5,-14,0,-14,2,-15,6,-13);
      if(!baby&&(role==="sister"||role==="hero"&&sex==="female")){
        oval(g,hair,-10,-11,4,5);oval(g,shine,-11,-12,2.5,3);
        line(g,role==="hero"?"#dba75e":"#cea489",1.5,-9,-13,-7,-10);
      }
    }
    oval(g,p[1],-5,-2,2.2,3.4);line(g,p[2],1,-6,-4,-4,-4,-4,-2);
    if(role==="aunt"||role==="vendor")rect(g,"#f1c47d",-6,2,1.7,2);
    line(g,p[0],1.15,3.5,-5.4,5.5,-6,7.3,-5.8);
    if(blink)line(g,out,1.05,4,-2,6,-1.8,7,-2.1);
    else {oval(g,"#e5d4af",5.7,-2.3,1.65,1.02);rect(g,"#332734",6,-3,1,1.6);}
    line(g,"#633a3a",1,4.7,4,6.4,4.5,8.3,mood==="smile"?3.5:4);
    line(g,p[2],.65,6,5.4,7.5,5.2);
  }
  function actor(g,role,x,y,opts={}){
    const p=palettes[role],scale=opts.scale??({hero:.66,sister:.83,cousin:.62}[role]||1);
    const face=opts.face===-1?-1:1,step=opts.step||0,t=opts.t||0;
    const low=opts.low||0,lean=opts.lean||0,hips=-34+low,sh=hips-24;
    const target=(v,fallback)=>v?[(v[0]-x)/(scale*face),(v[1]-y)/scale]:fallback;
    if(opts.shadow!==false)shadow(g,x,y,scale*15);
    g.save();g.translate(x,y);g.scale(scale*face,scale);
    function leg(x0,back){
      const moving=opts.walk?Math.sin(step+(back?Math.PI:0)):0;
      const ankle=x0+moving*8+(low?7:0),ky=hips*.45;
      const knee=x0+(low?low*.87:1)+moving*3.3;
      line(g,out,7.3,x0,hips,knee,ky,ankle,-3-Math.max(0,moving)*3);
      line(g,back?p[0]:p[1],5.2,x0,hips,knee,ky,ankle,-3-Math.max(0,moving)*3);
      line(g,back?p[6]:p[7],7,x0,hips,knee,ky-5);
      poly(g,out,ankle-3,-3,ankle+1,-3,ankle+6,-1,ankle+6,.6,ankle-3,.6);
      rect(g,"#bc8758",ankle+1,-2,3,1);
    }
    leg(-5,true);leg(4,false);
    // In profile a relaxed far arm is concealed by the torso. Draw it only
    // for a visible two-hand action with a specified target.
    const far=opts.other?arm(g,p,[lean+2,sh+4],target(opts.other),true):null;
    poly(g,out,-6+lean,sh-2,4+lean,sh-3,9+lean,sh+3,6,hips-2,8,hips+3,-8,hips+3,-10,hips-1);
    poly(g,p[4],-5+lean,sh-1,3+lean,sh-1,7+lean,sh+4,4,hips-2,6,hips+1,-7,hips+1,-8,hips-1);
    poly(g,p[3],-6+lean,sh+1,-2+lean,sh+2,-3,hips-5,3,hips,-7,hips+1,-8,hips-2);
    line(g,p[5],1,-1+lean,sh,1+lean,sh+3,5+lean,sh+1);
    line(g,p[3],1,4+lean,sh+8,2+lean,sh+12);
    line(g,p[5],.8,-4,hips-2,1,hips-1);
    if(role==="aunt"||role==="vendor"||role==="sister"){
      for(let j=0;j<3;j++)for(let i=0;i<2;i++){
        const vx=-3+lean*(1-j*.2)+i*5+(j%2),vy=sh+7+j*5;
        line(g,p[5],.8,vx-1,vy,vx,vy-1,vx+1,vy);rect(g,p[3],vx,vy+1,.8,.8);
      }
    }
    if(role==="sister"||role==="aunt"||role==="vendor"){
      poly(g,p[6],-7,hips-3,5,hips-3,11,hips+15,8,hips+17,-9,hips+17,-10,hips+14);
      for(let j=0;j<3;j++)line(g,p[7],1,-5+j*5,hips, -4+j*6,hips+13);
      for(let j=0;j<4;j++)line(g,p[7],.7,-6+j*4,hips+10,-5+j*4,hips+9,-3+j*4,hips+10);
      line(g,p[7],1,-8,hips+14,8,hips+14);
      if(role==="aunt")line(g,p[5],2.2,-7,hips-3,5,hips-4);
    }
    rect(g,p[1],lean-3,sh-7,7,7);
    g.save();g.translate(lean,sh-11+Math.sin(t*2.1)*.35);
    const child=role==="hero"||role==="cousin";
    g.scale(child?1.17:1,child?1.12:1);
    if(opts.tilt)g.rotate(opts.tilt);
    head(g,p,role,opts.sex,t,opts.mood||"smile");g.restore();
    const handTarget=target(opts.hand,[lean+8,sh+31]);
    const front=()=>arm(g,p,[lean-3,sh+3],handTarget,false,opts.point);
    const hand=front();
    g.restore();
    const contact=[x+hand[0]*scale*face,y+hand[1]*scale];
    if(far)contact.far=[x+far[0]*scale*face,y+far[1]*scale];
    contact.front=()=>{g.save();g.translate(x,y);g.scale(scale*face,scale);front();g.restore();};
    return contact;
  }
  function bundle(g,x,y,t,awake){
    g.save();g.translate(x,y);g.rotate(-.2);
    poly(g,"#272f49",-16,-2,-11,-8,8,-7,17,-2,19,6,13,11,-7,10,-15,4);
    oval(g,"#392934",-12,-5,7.8,8.5);oval(g,"#ae7451",-10,-4,6,6.2);
    poly(g,"#332735",-20,-4,-19,-11,-16,-14,-11,-14,-7,-12,-7,-9,-12,-10,-16,-6);
    line(g,"#533034",1.2,-10,-5,-7.4,-5);if(awake)rect(g,out,-8,-5,1,2);
    cloth(g,-5,-5,24,15,t);
    line(g,"#77433c",3.7,-8,1,-9,4,-4,6,4.5,5);
    line(g,"#bd8160",2.5,-8,1,-8,4,-4,5.5,4.5,5);
    oval(g,"#cd9269",5.3,4.9,2,1.6);
    line(g,"#e5ac80",1,5,3.5,6.5,3.6,6.8,4.5);rect(g,"#91523f",6,5.3,1,.7);g.restore();
  }
  function rattle(g,x,y,type,t){
    g.save();g.translate(x,y);g.rotate(Math.sin(t*8)*.20);
    if(type==="__bird"){
      oval(g,"#374d65",0,-2,5,3);poly(g,"#678c95",-3,-2,-7,-7,-7,-1,-3,1);
      oval(g,"#6399a0",3,-5,3.4,3);poly(g,"#d3a059",6,-6,10,-5,6,-4);rect(g,out,4,-6,1,1);
      line(g,"#ccbb82",1,-2,0,1,1);
    }else{
      poly(g,"#a56c35",-5,1,-3,-5,-1,-7,2,-7,4,-4,4,0,6,2,-5,2);
      line(g,"#edbf68",1.4,-3,0,4,0);rect(g,"#efce86",-1,-9,2,3);oval(g,"#4e3835",1,3,1.3,.9);
    }g.restore();
  }
  function chicken(g,x,y,t){
    g.save();g.translate(x,y);const step=Math.sin(t*12)*2;
    line(g,"#9c6034",1.5,-2,1,-2-step,6,-4-step,6);line(g,"#aa703a",1.4,3,1,4+step,6,2+step,6);
    poly(g,"#734938",4,-2,9,-8,8,-11,5,-8,3,-8,1,-5);
    oval(g,"#bb8758",0,-2,6.7,4.6);oval(g,"#d6aa74",-4,-5,3.3,5);oval(g,"#e3bd83",-6,-9,3.1,2.7);
    poly(g,"#b64c38",-8,-11,-8,-13,-6,-12,-5,-13,-4,-11);
    rect(g,out,-7,-10,1,1);poly(g,"#d89b4d",-9,-10,-12,-9,-9,-8);g.restore();
  }
  function sack(g,x,y,broken=false){
    poly(g,"#704332",x-4,y-7,x+5,y-7,x+4,y+4,x-4,y+4);
    poly(g,"#d4a164",x-4,y-7,x+2,y-5,x+1,y+4,x-3,y+4);
    poly(g,"#ac7545",x+2,y-5,x+5,y-7,x+4,y+4,x+1,y+4);
    if(broken)line(g,"#654134",1,x-3,y-3,x,y-1,x-2,y+1);
  }
  function tray(g,x,y,food=false){
    oval(g,"#3d464b",x,y,15,3);oval(g,"#a0a9a0",x,y-1,14,2.6);oval(g,"#697f80",x,y-1.2,12,1.4);
    if(food)for(const [dx,dy] of [[-7,-2],[-1,-3],[6,-1],[1,-1]])oval(g,"#bc753a",x+dx,y+dy,3,2.4);
  }
  function fryingPan(g,x,y,t){
    poly(g,"#44313a",x-13,y+6,x+11,y+6,x+13,y+18,x-15,y+18);
    poly(g,"#dd9050",x-5,y+11,x-3,y+6,x,y+9,x+3,y+4,x+5,y+11,x+3,y+14,x-4,y+14);
    oval(g,"#494443",x,y,18,7);oval(g,"#b59665",x,y-2,16,4.7);oval(g,"#745134",x,y-2,14.5,3);
    for(let i=0;i<4;i++){oval(g,"#ce8f46",x-9+i*5.5,y-2+Math.sin(i+t)*.5,2.8,1.8);}
    for(let i=0;i<3;i++){const h=(t*6+i*3)%8;rect(g,"#d4b998",x-7+i*6,y-7-h,1.4,1.4);}
  }
  function mat(g,x,y,w,h){
    const l=x-w/2,r=x+w/2;
    poly(g,"#876a47",l+5,y-h,r-5,y-h,r+1,y,l-1,y);
    poly(g,"#c19b6d",l+5,y-h,r-5,y-h,r,y-1,l,y-1);
    for(let i=0;i<5;i++){
      const yy=y-h+2+i*(h-4)/5,j=(y-yy)/h*5;
      line(g,i%2?"#d4b280":"#b08960",.65,l+j,yy,r-j,yy);
    }
    line(g,"#87705e",1.3,l+4,y-h+1,l+.6,y-1);
    line(g,"#87705e",1.3,r-4,y-h+1,r-.6,y-1);
  }
  // Poses on the mat use a hip resting on folded legs. All of the supporting
  // silhouette (thighs, knees, shins, feet) is below the shirt hem and sits
  // behind the far edge of the board, so it needs no foreground redraw.
  function floorPlayer(g,role,x,y,cfg={}){
    const p=palettes[role],f=cfg.face===-1?-1:1,k=cfg.scale||1;
    const lean=cfg.lean||0,kneel=!!cfg.kneel,crouch=!!cfg.crouch,near=cfg.hand;
    const sy=crouch?-32:kneel?-29:-28,cy=sy-11,hip=crouch?-14:kneel?-10:-8;
    const local=([xx,yy])=>[(xx-x)/k*f,(yy-y)/k];
    shadow(g,x,y+1,k*(kneel?14:18));g.save();g.translate(x,y);g.scale(k*f,k);
    if(cfg.bench){
      for(let i=0;i<2;i++){
        const px=i?4:-5,dx=(i?1:-1)*Math.sin((cfg.t||0)*4+i)*2;
        line(g,out,6,px,hip,px+2,-1,px+dx,10);line(g,p[7],4.5,px,hip,px+2,-1);
        line(g,p[1],3.3,px+2,0,px+dx,10);oval(g,out,px+dx+1.6,11,3.7,1.5);
      }
    }else if(crouch){
      line(g,out,5,-5,hip,2,-14,-6,-3);line(g,p[7],4.2,-5,hip,2,-14);line(g,p[1],3.4,2,-13,-6,-3);
      oval(g,out,-4.5,-1,4.5,1.5);
      line(g,out,5.5,2,hip+1,13,-14,6,-3);line(g,p[6],4.3,2,hip+1,13,-14);line(g,p[1],3.5,13,-13,6,-3);
      oval(g,out,8,-1,5,1.7);line(g,p[2],.9,6,-2,10,-2);
    }else if(kneel){
      // Shins lie on the ground behind planted knees; weight sits on the heels.
      poly(g,out,-10,hip-3,4,hip-3,12,-6,15,-2,12,1,-15,1,-18,-1,-16,-4,-3,-5);
      poly(g,p[7],-9,hip-3,4,hip-3,11,-5,13,-2,10,-.5,-4,-1,-8,-4,-11,-6);
      poly(g,p[6],-13,-4,-6,-4,-2,-1,-14,-.6,-17,-1.5);
      poly(g,p[1],-15,-4,-17,-6,-19,-5,-18,-2,-14,-1);
      line(g,p[7],.8,1,-3,9,-2,12,-3);
    }else{
      // Far knee, crossed shins and near knee share the seat on the rug.
      poly(g,out,-8,hip-3,3,hip-3,10,-9,15,-8,18,-5,16,-2,7,1,-9,1,-17,-1,-19,-4,-16,-8);
      poly(g,p[7],-7,hip-2,3,hip-2,10,-8,15,-7,16,-5,13,-3,4,-2,-7,-3,-13,-2,-17,-4,-14,-7);
      poly(g,p[6],-11,-5,-6,-7,2,-5,10,-3,7,-1,-4,-1);
      poly(g,p[1],-7,-2,-5,-3,2,-2,6,-.3,3,.5,-5,.4);
      line(g,p[2],.8,-4,-2,1,-1);
    }
    // The far hand rests ON a knee; shoulder, sleeve and elbow stay together.
    const shoulderX=lean-3;
    line(g,out,4.5,shoulderX,sy+2,shoulderX-6,sy+11,-8,hip+1);
    line(g,p[1],3.2,shoulderX,sy+2,shoulderX-6,sy+11,-8,hip+1);
    line(g,p[3],5,shoulderX,sy+1,shoulderX-3.4,sy+6.5);
    oval(g,p[1],-8,hip+1,2.1,1.45);
    poly(g,out,lean-6,sy,lean-2,sy-3,lean+3,sy-3,lean+7,sy,lean+8,sy+5,5,hip,6,hip+2,-8,hip+2,-9,hip-1);
    poly(g,p[4],lean-5,sy,lean-2,sy-2,lean+3,sy-2,lean+6,sy+1,lean+7,sy+5,4,hip,5,hip+1,-7,hip+1,-7,hip-1);
    poly(g,p[3],lean-5,sy+1,lean-2,sy+4,lean-3,sy+12,-3,hip-1,-7,hip,-7,hip-2);
    line(g,p[5],.8,lean-1,sy,lean+2,sy+2,lean+5,sy+1);
    line(g,p[5],.75,-4,hip-.5,3,hip-.2);
    if(role==="sister"||role==="aunt")for(let j=0;j<3;j++)for(let i=0;i<2;i++)
      line(g,p[5],.75,lean-3+i*5,sy+6+j*4,lean-2+i*5,sy+5+j*4);
    rect(g,p[1],lean-2.2,sy-6,5.4,5);
    const gs=.86+(role==="sister"||role==="aunt"||role==="guest"?0:.07);
    g.save();g.translate(lean+.5,cy);g.rotate(cfg.gaze||0);g.scale(gs,gs);
    head(g,p,role,cfg.sex||"female",cfg.t||0,"smile");g.restore();
    const s=[lean+3,sy+2],end=near?local(near):[8,hip-.4],dx=end[0]-s[0],dy=end[1]-s[1];
    const d=Math.hypot(dx,dy)||1,length=Math.min(d,cfg.reach||36),ux=dx/d,uy=dy/d;
    const bend=near?Math.min(9,Math.sqrt(Math.max(0,18*18-length*length/4))):5;
    const elbow=[s[0]+ux*length*.5-uy*bend,s[1]+uy*length*.5+ux*bend];
    const palm=[s[0]+ux*length,s[1]+uy*length];
    line(g,out,4.4,...s,...elbow,...palm);
    line(g,p[1],3.2,...s,...elbow,...palm);
    line(g,p[4],5.8,...s,mix(s[0],elbow[0],.38),mix(s[1],elbow[1],.38));
    line(g,p[2],.9,elbow[0]+.45,elbow[1]-.75,palm[0],palm[1]-.65);
    oval(g,p[1],...palm,2,1.45);
    const tip=cfg.point?3.7:0;
    if(tip)line(g,p[2],1.25,palm[0],palm[1]-.6,palm[0]+tip,palm[1]-.4);
    else line(g,p[2],.8,palm[0]-.7,palm[1]-.9,palm[0]+1,palm[1]-.7);
    g.restore();return [x+(palm[0]+tip)*k*f,y+palm[1]*k];
  }
  function familyGame(g,s,t){
    const a=s.action==="a",b=s.action==="b",branch=a||b,sex=s.sex||s.s?.sex;
    const step=(lo,hi)=>ease(t,lo,hi);
    const sit=(role,x,y,c)=>floorPlayer(g,role,x,y,{sex,t,...c});
    mat(g,151,143,158,28);
    if(a&&t>=2.65){
      // A second camera follows the seeds from the girl's lap to the helper.
      const give=step(2.7,3.83),fall=step(3.2,4);
      const lap=sit("hero",91,135,{face:1,scale:1.03,lean:1,hand:[101,126]});
      for(let i=0;i<4;i++)seed(g,lap[0]-10+i*3,130+(i%2)*1.7);
      board(g,103,141,.65);
      const from=sit("sister",133,128,{face:1,scale:1.12,lean:5,kneel:true,hand:[149+13*give,110]});
      const to=sit("cousin",186,130,{face:-1,scale:.97,lean:4,hand:[168,114]});
      for(let i=0;i<3;i++){
        const f=clamp(fall*1.45-i*.17);
        seed(g,mix(from[0],to[0],f)+(i-1)*1.8,mix(from[1]-2,to[1]-1.5,f));
      }
      return;
    }
    const bx=148,by=134,bk=.92;
    // The back player sits beyond the board, the guide kneels at its RIGHT
    // end. No part of the wooden playing field intersects either torso.
    board(g,bx,by,bk);
    const sh=sit("sister",92,122,{face:1,scale:1.06,lean:2,
      hand:a&&t<1.1?[118,112]:[104,112]});
    if(!branch || t<.6){
      mat(g,147,125,36,10);
      actor(g,"cousin",149,111,{scale:.73,lean:4,face:1,sex,t,hand:[160,84]});
      actor(g,"hero",196,139,{scale:.84,face:-1,lean:2,sex,t,hand:[180,111]});
      if(a)seed(g,sh[0]+1,sh[1]-2);
      return;
    }
    const settle=step(.6,1.18);
    if(a){
      actor(g,"cousin",207,131,{scale:.72,face:-1,lean:2,sex,t,hand:[199,106]});
      const take=step(1,1.65),spill=step(1.65,2.4);
      const h=sit("hero",151,120,{face:-1,scale:.95,lean:1+settle*2,
        hand:[mix(139,145,take),mix(106,112,take)]});
      for(let i=0;i<5;i++){
        const f=clamp(spill*1.5-i*.1);
        seed(g,h[0]+(i-2)*2.1*f,h[1]-1.8+f*(5.2+i%2));
      }
      return;
    }
    const turn=step(1.14,3.65),pitIndex=Math.min(3,1+Math.floor(turn*2.99));
    const working=bx-22+8.8*(1+turn*2),next=working+8.8;
    const release=step(3.45,4.05);
    const p=sit("cousin",139,121.8,{face:1,scale:.94,lean:4,gaze:.38+.14*turn,
      hand:[working,125.8-Math.sin(turn*Math.PI*3)*1.7-release*1.2]});
    sit("hero",184,138,{face:-1,scale:1.02,lean:3,kneel:true,point:true,gaze:.23,
      hand:[next+3.7,132]});
    for(let i=1;i<pitIndex;i++)seed(g,bx-22+i*8.8,by-3.4);
    seed(g,mix(p[0],working,release),mix(p[1]-.5,by-3.4,release));
  }
  function scene(g,s,raw,reduced){
    const beat=s.beat,action=s.action||"event",toy=s.toy;
    const branch=action==="a"||action==="b",a=action==="a",b=action==="b";
    const t=reduced?4.6:Math.max(0,raw||0),sway=Math.sin(t*2.4),sweep=wave(t*2.9);
    const rise=(x,y)=>ease(t,x,y);
    const sex=s.sex||s.s?.sex||"female",age=s.age??s.s?.age??4;
    const who=(r,x,y,o={})=>actor(g,r,x,y,{t,sex,...o});
    const hero=(x,y,o={})=>who("hero",x,y,{scale:age<2?.56:age<4?.67:.77,...o});
    const elder=(x,y,o={})=>who("aunt",x,y,{scale:1.19,...o});
    const guest=(x,y,o={})=>who("guest",x,y,{scale:1.13,...o});
    const sib=(x,y,o={})=>who("sister",x,y,{scale:.91,...o});
    const mate=(x,y,o={})=>who("cousin",x,y,{scale:.72,...o});
    const store=(x,y,o={})=>who("vendor",x,y,{scale:1.2,...o});
    if(["wrap","shoulder","cradle-gate"].includes(beat)){
      const lower=rise(.15,2.5),bounce=Math.sin(t*2.7)*.8;
      if(beat==="cradle-gate"){
        guest(226,125,{scale:.87,face:-1,hand:[213,71-sweep*5]});
        stool(g,141,144,71,30);poly(g,"#653f36",101,102,111,125,165,126,176,102);
        for(let i=0;i<8;i++)line(g,"#a57b54",1.5,106+i*8,106,112+i*7,123);
        elder(95,143,{hand:[120,91-lower*12],other:[111,95],tilt:.12});
        bundle(g,140,101+bounce,t,true);
        cloth(g,107,95-lower*17,46,15+4*(1-lower),t);
      }else{
        const transfer=beat==="shoulder"?rise(.3,2.6):0;
        const x=mix(128,170,transfer),y=mix(85,78,transfer)+bounce;
        let carrier;
        if(beat==="shoulder"){
          carrier=guest(181,145,{face:-1,scale:1.19,hand:[x-3,y+10],other:[x+12,y+3],tilt:-.08});
          cloth(g,169,76,17,25,t);
        }
        const release=ease(transfer,.47,.96);
        elder(111,147,{hand:[mix(Math.min(140,x+5),118,release),mix(y+6,108,release)],
          ...(release<.7?{other:[Math.min(135,x-6),y-2]}:{}),tilt:.15});
        bundle(g,x,y,t,!lower||!!toy);
        if(carrier&&transfer>.45)carrier.front();
        if(beat==="wrap")oval(g,palettes.aunt[1],x+5,y+6.2,3.4,1.8);
      }
      if(toy){
        const tx=beat==="cradle-gate"?157:145;
        const hand=mate(tx+21,126,{face:-1,scale:.62,hand:[tx,84+sway*4],tilt:-.07});
        rattle(g,hand[0]-2,hand[1]-8,toy,t);
      }
      return;
    }
    if(beat==="ayo"){familyGame(g,s,t);return;}
    if(beat==="gourd"){
      const depart=rise(.75,3.6);
      chicken(g,92-32*depart,116-7*depart,t);
      floorPlayer(g,"guest",108,134,{face:1,kneel:true,scale:1.13,lean:3,t,hand:[119,121]});
      const x=146,y=138;shadow(g,x,y,12);
      poly(g,"#b88048",x-11,y,x-10,y-4,x-6,y-8,x-2,y-9,x+4,y-9,x+9,y-5,x+11,y);
      line(g,"#dab483",1.3,x-8,y-4,x-4,y-7,x,y-7);line(g,"#805338",1.5,x-10,y,x+10,y);
      floorPlayer(g,"hero",169,138,{face:-1,crouch:true,scale:.85,lean:4,t,sex,gaze:.19,
        hand:[150,129-sweep*2.5],point:true});return;
    }
    if(beat==="hawker"){
      const x=mix(197,163,rise(.1,1.8));
      const h=hero(125,137,{hand:[138,b?95-sweep*5:102],point:!b,tilt:-.12});
      // The vendor steps away from his bean-cake cart to greet the child.
      for(const wheel of [206,226]){oval(g,"#3f393d",wheel,132,4.5,4.5);oval(g,"#b49169",wheel,132,1.5,1.5);}
      rect(g,"#876743",200,115,32,13);rect(g,"#b8905f",199,113,35,3);line(g,"#644a3b",2,200,117,193,113);
      tray(g,215,111,true);
      const v=guest(x,138,{face:-1,low:a?11:0,lean:a?8:2,walk:t<1.8,step:t*9,hand:b?[x+18,37-sweep*2]:[x-13,96]});
      if(b){cloth(g,h[0]-3,h[1]-11,10,12,t);oval(g,palettes.guest[1],v[0],v[1]-2,2.7,3.5);
        for(let j=0;j<3;j++)line(g,palettes.guest[2],1,v[0]-1.7+j*1.5,v[1]-3,v[0]-2+j*1.8,v[1]-6+(j%2));}
      return;
    }
    if(beat==="foot"||beat==="line"||beat==="cloth-shell"||beat==="pinhole"||beat==="hide"){
      if(beat==="foot"){
        const k=rise(0,2.2),cx=mix(158,140,k);
        hero(cx,136,{walk:t<2.2,step:t*10,tilt:.2,hand:[cx-2,119]});
        elder(108,141,{low:12,lean:8,hand:[129,111+k*4]});
        cloth(g,124,111+k*3,27,19,t);return;
      }
      if(beat==="hide"){
        const k=branch?rise(.1,2.9):0;
        if(a&&t>=1){
          const together=rise(1.03,2.9);
          elder(212,138,{low:6,lean:6,face:-1,hand:[184,88],other:[183,95]});
          const childX=mix(119,134,together);
          shadow(g,childX-15,139,20);shadow(g,165,139,20);
          proneChild(g,151,130,-1,palettes.sister,"sister","female",t);
          cloth(g,157,70,34,53,t);
          poly(g,"#495f8b",157,117,161,122,150,126,157,121);
          proneChild(g,childX,130,1,palettes.hero,"hero",sex,t);
          // The hand at the hem belongs to the same child visible to its left.
          line(g,palettes.hero[1],2.3,childX-4,139,childX+2,139,childX+16,125);
          return;
        }
        if(b&&t>=1){
          const into=rise(1,3.05);
          elder(177,140,{face:-1,lean:4,low:5,hand:[156,105]});
          cloth(g,155,77,32,36,t);
          const c=sib(157,139,{face:-1,scale:.78,low:4,hand:[143,99],tilt:-.08});
          const hx=mix(118,137,into);
          const h=hero(hx,140,{scale:.72,lean:3,hand:[hx+17,110],other:[hx+15,103],walk:into<1,step:t*8});
          // A corner comes round the cousin's shoulder inside the hug.
          // The faces and both children's feet remain outside the cloth.
          poly(g,"#323e66",164,93,159,95,151,99,148,103,145,119,155,122,162,115,167,102);
          poly(g,"#6379a4",163,96,159,99,153,102,150,117,154,119,159,107);
          line(g,"#d2d3c1",1.2,151,115,153,113,155,115,153,117,151,115);
          c.front();h.front();return;
        }
        elder(149,139,{low:7,hand:[164,94],other:[137,91]});
        sib(175,137,{face:-1,low:a?18*k:1,lean:a?8*k:3,hand:[164,111]});
        const hx=mix(111,branch?139:115,k);
        const hand=hero(hx,138,{low:branch?13*k:1,lean:4+k*5,hand:[hx+14,113-k*4],other:[hx+13,114],tilt:.08});
        const lift=a?17*k:0;
        cloth(g,137,61+2*sway,43,66-lift,t);
        if(a&&k>.25){
          // The cousin lowers her face right down into the gap under the hem.
          g.save();g.translate(151,129-lift*.4);g.scale(-.57,.57);head(g,palettes.sister,"sister","female",t,"smile");g.restore();
        }
        if(b&&k>.45){oval(g,palettes.hero[1],hand[0]+2,hand[1],3,1.6);}
        return;
      }
      if(beat==="line"){
        const k=rise(0,2.8);line(g,"#634a3a",1.3,82,66,204,62);
        elder(108+55*k,138,{walk:t<2.8,step:t*7,face:k>.8?-1:1,hand:[121+55*k,83]});
        cloth(g,119,65,45,43,t);
        hero(108+36*k,142,{walk:t<2.8,step:t*11,hand:[122+36*k,114],tilt:-.13});return;
      }
      if(beat==="pinhole"){
        floorPlayer(g,"aunt",176,134,{scale:1.18,kneel:true,face:-1,lean:2,hand:[164,111],t});
        const peek=rise(.2,2.4),left=mix(128,126,peek),top=mix(89,77,peek);
        const h=hero(117,137,{scale:.73,lean:3,tilt:-.06,hand:[left+4,top+20],other:[left+15,top+19]});
        // From the side both profiles stay visible. The eye-level aperture
        // separates the two silhouettes and opens onto the courtyard.
        g.save();g.beginPath();g.rect(0,0,W,H);g.moveTo(left+20.3,top+7.7);
        g.arc(left+19,top+7.7,1.3,0,Math.PI*2);g.clip("evenodd");
        cloth(g,left,top,24,20,t);
        oval(g,"#364666",left+19,top+7.7,3.1,2.8);
        g.restore();
        h.front();return;
      }
      elder(163,138,{face:-1,lean:3,hand:[145,91]});
      const h=hero(116,137,{hand:[133,95],lean:5,tilt:-.15});
      const width=32-14*wave(t*2);
      cloth(g,h[0],h[1]-14,width,24,t);
      poly(g,"#eadfba",h[0]+8,h[1],h[0]+5,h[1]-5,h[0]+6,h[1]-8,h[0]+10,h[1]-10,h[0]+15,h[1]-6,h[0]+11,h[1]);return;
    }
    if(beat==="stall"||beat==="cup"||beat==="frying"){
      const h=rise(.15,2.7);
      if(beat==="frying"){
        const ladle=.5+.5*Math.sin(Math.min(t,3.4)*4-.9);
        const hand=store(166,136,{face:-1,lean:6,hand:[140,98-19*ladle]});
        const panY=115;fryingPan(g,143,panY,t);
        const tipX=hand[0]-4,tipY=hand[1]+13;
        line(g,"#4e4c48",2,hand[0],hand[1],tipX,tipY);oval(g,"#a9a590",tipX,tipY,4.2,2);
        if(t<1.85)oval(g,"#d89f50",tipX,tipY-1.6,2.6,1.4);
        elder(91,145,{hand:[102,91],other:[87,83]});
        g.save();g.translate(102,76+bounceAt(t));g.scale(.64,.64);head(g,palettes.hero,"baby",sex,t,"smile",true);g.restore();
        cloth(g,92,81,23,24,t);return;
      }
      if(beat==="cup"){
        sib(103,139,{hand:[119,109]});guest(184,135,{scale:1.04,face:-1,hand:[165,100]});
        const hand=hero(137,138,{face:1,hand:[mix(143,131,h),112-26*h],tilt:-.12});
        const x=hand[0]+mix(2,-.4,h),y=hand[1]-2;
        g.save();g.translate(x,y);g.rotate(mix(Math.PI,1.48,h));
        poly(g,"#5f7273",-4,-4,4,-4,3,4,-3,4);rect(g,"#c8d6c2",-3,-3,5,6);rect(g,"#667e91",-4,-4,8,1.4);
        line(g,"#778589",1,3,-2,6,-2,6,1,4,2);g.restore();return;
      }
      elder(81,127,{scale:.94,hand:[98,82]});
      const fit=rise(1.15,2.8),release=rise(3.05,3.85);
      const fitHand=[mix(mix(141,155,fit),134,release),mix(mix(99,73,fit),103,release)];
      const v=store(120,137,{lean:5,hand:a?fitHand:[136,98],other:[124,102]});
      stool(g,148,140,30,24);rect(g,"#cdae7a",132,113,33,3);
      const x=159,give=rise(.4,2.9);
      const kid=hero(x,139,{face:-1,lean:3,hand:[146,111-4*give]});
      const guestX=189-7*give;
      const recv=guest(guestX,133,{scale:1.03,face:-1,low:b?8:0,hand:[guestX-15,109]});
      if(a){
        sack(g,kid[0],kid[1]-3,true);sack(g,137,108);sack(g,148,109);
        const hatX=mix(v[0],x,fit),hatY=mix(v[1]-2,72,fit);
        poly(g,"#795238",hatX-8,hatY+3,hatX,hatY-5,hatX+8,hatY+2,hatX+5,hatY+4);
        poly(g,"#eac68c",hatX-7,hatY+1,hatX,hatY-4,hatX+6,hatY+1);rect(g,"#c79965",hatX-8,hatY+1,15,2);
      }else if(b){
        tray(g,mix(147,recv[0],give),112-2*give);
      }else{sack(g,141,108);tray(g,153,112);}
      fryingPan(g,101,119,t);return;
    }
    if(beat==="rain-board"){
      const stage=branch?rise(.3,3.5):0,inside=a&&t>=2.4;
      const lift=a?rise(.4,1.5):0;
      if(a&&t>.6){
        const dx=inside?mix(-2,11,rise(2.4,3.9)):stage*11;
        const by=118-lift*12;
        const l=elder(122+dx,140,{low:4,walk:stage>0&&stage<1,step:t*8,lean:4,hand:[142+dx,by]});
        const r=guest(200+dx,139,{face:-1,low:5,walk:stage>0&&stage<1,step:t*7.2,lean:4,hand:[178+dx,by]});
        board(g,(l[0]+r[0])/2,by-2,.65);l.front();r.front();
        hero(84+dx,138,{face:1,walk:stage>0&&stage<1,step:t*10,lean:1,hand:[96+dx,111]});
      }else{
        floorPlayer(g,"aunt",99,128,{face:1,scale:1.12,lean:3,kneel:true,t,hand:[113,117]});
        const nh=guest(192,137,{face:-1,lean:1,hand:b?[172,60]:[178,107]});
        board(g,146,132,.85);
        floorPlayer(g,"hero",160,124,{face:-1,scale:.91,crouch:true,lean:5,gaze:.25,t,sex,hand:[137,128],point:true});
        if(b){
          const right=nh[0],cy=nh[1]-2,span=45*Math.max(.18,stage),left=right-span,ridge=cy-10*stage;
          poly(g,"#293856",left,cy-1,left+span*.65,ridge,right,cy,right-1,cy+2,left+span*.43,cy+1);
          poly(g,"#637b9d",left,cy-1,left+span*.65,ridge,left+span*.49,cy-2);
          line(g,"#a9b3bc",.9,left,cy-1,left+span*.45,cy,right,cy+1);
          for(let j=0;j<3;j++)oval(g,"#c6c6ad",left+span*(.26+j*.2),cy-2.4-j,2.1,1.1);
        }
      }
      if(!inside)for(let j=0;j<45;j++){const rx=(j*41+21)%300,ry=(j*29+t*68)%149;if(!b||rx<120||rx>177||ry<55)line(g,"#a1b9bc9c",.75,rx,ry,rx-2.3,ry+5);}
      return;
    }
    if(beat==="count"||beat==="return-seed"||beat==="lost-seed"){
      const k=rise(.2,2.8),bx=145,by=132;
      if(beat==="return-seed"){
        mat(g,179,140,71,12);
        const adultX=mix(89,106,rise(1.1,3.3));
        guest(adultX,130,{face:1,scale:.96,walk:t>1&&t<3.3,step:t*8,hand:[adultX+11,105],tilt:.18});
        board(g,bx,by,.84);
        const pick=rise(.65,1.5),place=rise(1.5,2.8);
        const hand=floorPlayer(g,"hero",184,134,{face:-1,crouch:true,scale:.88,lean:5,gaze:.27,t,sex,
          hand:[mix(182,165,place),mix(134,by-2,place)]});
        if(t<.75)seed(g,mix(203,182,rise(0,.75)),135);
        else if(t<2.75)seed(g,hand[0]-1,hand[1]+1-pick);
        else seed(g,bx+20,by-2);
      }else if(beat==="count"){
        board(g,bx,by,.86);
        const l=floorPlayer(g,"guest",111,124,{face:1,kneel:true,scale:1.04,lean:5,t,hand:[126,123-3*sweep]});
        seed(g,l[0]+2,l[1]-1);
        floorPlayer(g,"hero",185,136,{face:-1,crouch:true,scale:.92,lean:5,gaze:.29,t,sex,
          hand:[mix(168,166,k),mix(122,132,k)],point:true});
      }else{
        stool(g,98,136,20,14);
        guest(97-12*k,136,{face:1,low:14*(1-k),walk:k>.45&&k<1,step:t*5,hand:[109-12*k,100]});
        board(g,164,126,.77);
        proneChild(g,143-2*k,130,-1,palettes.hero,"hero",sex,t);
        if(k>.28)seed(g,101,129);
      }
      return;
    }
    if(beat==="tape"){
      const v=elder(117,141,{low:9,lean:6,hand:[141,101]});
      const h=hero(157,139,{face:-1,hand:[142,107-sweep*3],other:[146,108]});
      line(g,"#6e4a38",2.6,v[0],v[1],139,113,h[0],h[1]);line(g,"#edd092",1.5,v[0],v[1],139,112,h[0],h[1]);
      for(let i=0;i<4;i++)rect(g,"#754d3d",mix(v[0],139,i/4),mix(v[1],112,i/4),1,1);
      oval(g,"#e8c687",h[0]+1,h[1],2.3,2);oval(g,palettes.hero[1],h[0]+1,h[1],1.2,1.2);return;
    }
    if(beat==="yam"){
      const k=rise(.55,2.6),hx=168;
      const whoHand=guest(117,137,{low:9,lean:6,hand:[142,100]});
      const x=whoHand[0]+2,y=whoHand[1]+12;
      line(g,"#714938",2,x-9,y-4,x-5,y-11,x-1,y-12,x+4,y-11,x+9,y-4);
      poly(g,"#704d3e",x-12,y-5,x+12,y-5,x+8,y+5,x-8,y+5);
      poly(g,"#bb8853",x-11,y-4,x+11,y-4,x+7,y+4,x-7,y+4);
      for(let i=-6;i<=6;i+=4)line(g,"#daae71",.8,x+i,y-2,x+i+2,y+3);
      line(g,"#785239",1,x-9,y,x+9,y);
      oval(g,"#71403f",x-5,y-5,5.2,2.9);line(g,"#b06c55",1,x-8,y-5,x-6,y-6);
      oval(g,"#b86c42",x+3,y-5,4.8,3);line(g,"#e3ae6f",1.2,x+1,y-6,x+4,y-6);
      rect(g,"#553c33",x+5,y-4,1.6,1);line(g,"#d6a36c",1.2,x-12,y-3,x+12,y-3);
      const h=hero(hx,138,{face:-1,hand:[mix(x+5,hx-9,k),mix(y-6,85,k)]});
      if(k>.65){rect(g,"#634030",hx-9,85,2,1.5);rect(g,"#775039",h[0]-.8,h[1]-1,1.3,1.1);}return;
    }
    if(beat==="stool"){
      const k=rise(.3,2);
      stool(g,146,140,63,16);
      guest(186,130,{face:-1,hand:[174,89]});
      floorPlayer(g,"hero",122+6*k,124,{scale:.83,bench:true,face:1,t,sex});
      floorPlayer(g,"cousin",169-6*k,124,{scale:.84,bench:true,face:-1,t:t+.3,sex});return;
    }
    if(beat==="calendar"){
      const k=rise(.2,2.8);elder(100,137,{hand:[117,96],other:[111,94]});oval(g,"#eee1c4",117,96,2.4,1.3);
      if(age<2){bundle(g,105,91,t,true);}else hero(131,141,{face:1,hand:[145,110],tilt:-.18});
      const v=guest(164,136,{hand:[181,80],lean:4});
      rect(g,"#574944",183,67,24,26);rect(g,"#ecdbb8",183,66,23,25);rect(g,"#9e5344",183,66,23,4);
      for(let j=0;j<3;j++)for(let i=0;i<5;i++)rect(g,"#84755c",186+i*4,73+j*5,1.2,1.5);
      g.strokeStyle="#a94232";g.lineWidth=1.4;g.beginPath();g.arc(190,78,3,-Math.PI/2,-Math.PI/2+6.28*Math.max(.03,k));g.stroke();
      line(g,"#674531",1.1,v[0],v[1],188,79);return;
    }
    if(beat==="card-photo"){
      // A relative's photograph arrives at home. The player stays with family.
      const k=rise(.3,2.4);elder(128,143,{lean:3,hand:[147,92],other:[136,88]});
      bundle(g,140,90+bounceAt(t),t,false);
      const v=guest(168,142,{face:-1,hand:[151,88-k*4],other:[157,91],tilt:.12});
      const x=v[0]-3,y=v[1]-7;
      rect(g,out,x-1,y-2,10,14);rect(g,"#77969b",x,y-1,8,11);rect(g,"#eadbb7",x+1,y+1,6,7);
      rect(g,"#8d644e",x+2,y+2,4,1);rect(g,"#aaa188",x+2,y+4,3,1);rect(g,"#6f8590",x+2,y+5.5,3,1);return;
    }
  }
  const room=new Set(["wrap","shoulder","cradle-gate","calendar","card-photo"]);
  const stall=new Set(["frying","cup","stall","hawker","stool"]);
  function bounceAt(t){return Math.sin(t*2.9)*.6;}
  function draw(ctx,shot,time,reduced,art){
    if(!layer){layer=document.createElement("canvas");layer.width=W;layer.height=H;}
    const g=layer.getContext("2d");
    const t=reduced?4.6:Math.max(0,time||0);
    let z=1.36,cx=148,cy=95;
    if(shot.beat==="wrap"||shot.beat==="shoulder"){
      const k=ease(t,.25,2.6);z=1.44+.63*k;cx=shot.beat==="wrap"?127:150;cy=mix(87,76,k);
    }else if(shot.beat==="cradle-gate"){z=1.4;cx=147;cy=91;}
    else if(shot.beat==="ayo"){z=shot.action==="a"&&t>=2.65?1.32:1.42;cx=shot.action==="a"&&t>=2.65?143:151;cy=96;}
    else if(shot.beat==="hawker"){z=1.2;cx=169;cy=86;}
    else if(shot.beat==="hide"){z=1.49;cx=147;cy=shot.action==="a"&&t>=1?107:99;}
    else if(shot.beat==="pinhole"){z=1.72;cx=148;cy=100;}
    cy=clamp(cy,H/(2*z),H-H/(2*z));cx=clamp(cx,W/(2*z),W-W/(2*z));
    g.clearRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);
    const shelter=shot.beat==="rain-board"&&shot.action==="a"&&t>=2.4;
    setting(g,room.has(shot.beat)||shelter?"room":stall.has(shot.beat)?"stall":"yard",art);
    if(shot.beat==="rain-board"&&!shelter)rect(g,"rgba(38,52,82,.35)",0,0,W,H);
    scene(g,shot,time,reduced);
    g.restore();
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(layer,0,0,600,300);ctx.restore();
  }
  globalThis.NgaChildArt=Object.freeze({draw});
})();
