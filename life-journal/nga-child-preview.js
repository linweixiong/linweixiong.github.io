/* A short reading of a real seed. The full game owns its own saves and clock. */
(() => {
  "use strict";
  const main=document.getElementById("main");
  const style=document.createElement("link");
  style.rel="stylesheet";style.href="./dhaka-preview.css?v=20261128-world";
  document.head.append(style);
  document.querySelector('[data-action="help"]').hidden=true;
  document.title="阿米娜的童年 · 忽然而已";
  main.innerHTML='<section class="chapter-reader" aria-labelledby="chapter-title"><p class="chapter-place">尼日利亚</p><h1 id="chapter-title">阿米娜的童年</h1>'+
    '<p id="chapter-age" aria-live="polite"></p><div id="chapter-scene"></div>'+
    '<div class="year-meter"><progress id="scene-progress" aria-label="本幕进度" max="1" value="0"></progress></div>'+
    '<div class="chapter-steps"><button class="primary" id="scene-next">下一幕</button><button class="secondary" id="scene-pause">暂停</button>'+
    '<button class="secondary" id="scene-again" hidden>再选一次</button></div>'+
    '<nav class="chapter-tools" aria-label="片段设置"><button type="button" class="text-btn" id="chapter-subtitles" aria-pressed="false">隐藏字幕</button>'+
    '<a href="?chapter=nga">长大后的棋局</a><a href="./">返回完整人生</a></nav></section>';
  const root=main.firstElementChild, host=document.getElementById("chapter-scene");
  const age=document.getElementById("chapter-age"),meter=document.getElementById("scene-progress");
  const next=document.getElementById("scene-next"),pause=document.getElementById("scene-pause"),again=document.getElementById("scene-again");
  const subtitles=document.getElementById("chapter-subtitles");
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let state,phase,mounted,beforeChoice,model,sceneIndex,elapsed,paused,raf=0,last=0;
  const duration=()=>phase==="result"?5400:phase==="birth"?6300:4900;
  function showAge(){
    let label=state.age+" 岁";
    if(phase==="end")label+=" · 这段童年已看完";
    else if(!root.classList.contains("without-subtitles"))label+=" · "+(phase==="birth"?"出生":model.eventTitle);
    age.textContent=label;
  }
  function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
  function tick(time){
    raf=0;
    if(last)elapsed+=Math.min(time-last,250);
    last=time;meter.value=Math.min(1,elapsed/duration());
    if(meter.value>=1)advance();
    else raf=requestAnimationFrame(tick);
  }
  function sync(){
    stop();
    pause.textContent=paused?"继续播放":"暂停";
    pause.setAttribute("aria-pressed",String(paused));
    mounted?.setPaused(paused);
    if(phase!=="choice"&&phase!=="end"&&!paused&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function show(type,context={}){
    stop();phase=type;elapsed=0;meter.value=0;
    model=LifeStageView.describe(state,context);
    if(type!=="choice"&&type!=="birth")model.items=[];
    showAge();
    next.hidden=type==="choice";next.textContent="下一幕";
    meter.hidden=type==="choice";pause.hidden=false;
    again.hidden=type!=="result";
    mounted?.destroy();host.innerHTML=LifeStageView.frame();
    host.querySelector("figcaption").hidden=root.classList.contains("without-subtitles");
    if(type==="choice"){
      state.pending.options.forEach((option,i)=>{
        const note=document.createElement("span");note.hidden=true;note.id="option-note-"+i;
        note.textContent=option.note||option.label;host.append(note);
      });
    }
    mounted=LifeStageView.mount(host.firstElementChild,{state,model,paused,
      onChoice(id,card){
        if(phase!=="choice"||state.pending?.id!==card)return;
        const previous=state,chosen=Life.choose(state,id);
        if(chosen===previous)return;
        beforeChoice=previous;state=chosen;
        const event=state.log.slice(previous.log.length).findLast(e=>e.kind==="choice");
        show("result",{event});
      },onAction(){return false;},onReview(){}});
    sync();
  }
  function advance(){
    if(phase==="end"){start();return;}
    if(phase==="choice")return;
    if(state.pending){show("choice");return;}
    const scene=state.scenes[sceneIndex++];
    if(scene){show("scene",{fraction:scene.at});return;}
    if(state.age>=5){
      stop();phase="end";meter.value=1;meter.hidden=false;
      mounted?.setPaused(true);
      pause.hidden=true;again.hidden=true;next.hidden=false;next.textContent="从出生再看一遍";
      showAge();return;
    }
    state=Life.advance(state);sceneIndex=0;
    advance();
  }
  function start(){
    state=Life.create({seed:525,birthYear:2026});
    sceneIndex=0;beforeChoice=null;paused=motion.matches;
    show("birth");
  }
  next.onclick=advance;
  pause.onclick=()=>{paused=!paused;sync();};
  again.onclick=()=>{if(phase==="result"&&beforeChoice){state=beforeChoice;show("choice");}};
  subtitles.onclick=()=>{
    const hidden=root.classList.toggle("without-subtitles");
    host.querySelector("figcaption").hidden=hidden;
    subtitles.setAttribute("aria-pressed",String(hidden));subtitles.textContent=hidden?"显示字幕":"隐藏字幕";
    showAge();
  };
  motion.addEventListener("change",()=>{paused=motion.matches;sync();});
  document.addEventListener("visibilitychange",sync);
  window.addEventListener("pagehide",e=>{stop();if(!e.persisted)mounted?.destroy();});
  window.addEventListener("pageshow",e=>{if(e.persisted)sync();});
  start();
})();
