/* All recordings start from an explicit player gesture. Leaving a moment stops playback. */
(() => {
  "use strict";
  const angklung=["angklung-low","angklung-high"];
  function bind(panel,view){
    const beat=globalThis.WorldChapters?.beat(view);
    let clips=[],labels=[];
    if(beat?.chapter.iso==="IDN"&&["intro","a","b","bEcho"].includes(beat.phase)){
      clips=angklung;
      labels=beat.phase==="bEcho"?["听他寄来的音","接上我的音"]:["摇第一个音","接第二个音"];
    }
    if(beat?.chapter.iso==="DEU"&&["a","aEcho","aLater"].includes(beat.phase)){
      clips=["quiet-chuckle"];labels=["听磁带里的笑声"];
    }
    panel.replaceChildren();panel.hidden=!clips.length;
    if(!clips.length)return null;
    const tracks=[];
    let active=true;
    const notice=document.createElement("span");
    notice.className="sound-status";notice.setAttribute("role","status");
    clips.forEach((clip,i)=>{
      const button=document.createElement("button");
      button.type="button";button.className="text-btn";button.textContent=labels[i];
      panel.append(button);
      button.onclick=async()=>{
        const audio=tracks[i]||(tracks[i]=new Audio("./assets/world-audio/"+clip+".mp3"));
        audio.onended=()=>{
          button.removeAttribute("data-sounding");
          if(active&&!panel.querySelector('[data-sounding]'))notice.textContent="已播完";
        };
        audio.currentTime=0;audio.volume=.76;
        try{
          await audio.play();
          if(!active){audio.pause();return;}
          button.dataset.sounding="true";
          notice.textContent=clips.length>1?(i?"高音":"低音"):"磁带播放中";
        }catch{if(active)notice.textContent="声音暂时无法播放。";}
      };
    });
    panel.append(notice);
    return ()=>{active=false;for(const track of tracks){if(track){track.onended=null;track.pause();}}};
  }
  globalThis.WorldSound=Object.freeze({bind});
})();
