/* A playable excerpt from a recorded life. Only the choice in this chapter is interactive. */
(() => {
  "use strict";
  const main = document.getElementById("main");
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "./dhaka-preview.css?v=20261128-world";
  document.head.append(style);
  const dhaka = {key:"dhaka",iso:"BGD",title:"画反了的门闩",place:"达卡",cardId:"local-BGD-bd-dhaka-door-panel",sourceKey:"BGD/bd-dhaka-panel"};
  const catalog = [...(window.WorldChapters?.all || []),dhaka];
  const countries = {CHN:"中国", FRA:"法国", EGY:"埃及", BRA:"巴西", IDN:"印度尼西亚", NGA:"尼日利亚", PAK:"巴基斯坦", JPN:"日本", DEU:"德国", MEX:"墨西哥", IND:"印度", BGD:"孟加拉国"};
  const requested = new URLSearchParams(location.search).get("chapter")?.toLowerCase();
  const chapter = catalog.find(row=>row.key===(requested==="bgd"?"dhaka":requested));
  const locationLabel = row => row.place.startsWith(countries[row.iso]) ? row.place : countries[row.iso]+" · "+row.place;
  document.querySelector('[data-action="help"]').hidden = true;
  if (!chapter) {
    document.title = "各国故事 · 忽然而已";
    main.innerHTML = '<section class="world-library"><header><div><p>忽然而已</p><h1>各国故事</h1></div><a href="./">返回完整人生</a></header><p class="library-note">从一段童年往事开始，看看那次选择在多年后留下了什么。片段可以重玩，你的人生存档会保留。</p><div class="library-grid"></div></section>';
    const grid = main.querySelector(".library-grid");
    const order = ["idn","pak","chn","fra","egy","bra","nga","jpn","deu","mex","ind-tamil","ind-punjab","dhaka"];
    for (const key of order) {
      const row = catalog.find(item=>item.key===key);
      if (!row) continue;
      const link = document.createElement("a");
      link.className = "library-card";
      link.href = "?chapter="+row.key;
      const image = document.createElement("img");
      image.alt = "";
      image.width = 600;
      image.height = 300;
      image.loading = grid.childElementCount<2?"eager":"lazy";
      image.decoding = "async";
      if(row===dhaka)image.src=LifeStageArt.assetURL("bangladesh-door/studio-girl");
      else{
        const view={state:{sex:WorldSampleCast[row.key]},mode:"event",sourceKey:row.sourceKey,eventId:WorldChapters.eventId(row.sourceKey,"intro")};
        image.src=LifeStageArt.assetURL(WorldMotion.shot(view).final);
      }
      const place = document.createElement("span"), title=document.createElement("h2");
      place.textContent = locationLabel(row);
      title.textContent = row.title;
      link.append(image,place,title);
      grid.append(link);
    }
    const report=document.createElement("a");
    report.className="library-report";report.href="./chapter-report.html";
    report.textContent="查看各国故事测试报告";
    grid.after(report);
    return;
  }
  const isDhaka = chapter===dhaka;
  const {cardId,sourceKey}=chapter;
  document.title = chapter.title+" · 忽然而已";
  main.innerHTML = '<section class="chapter-reader" aria-labelledby="chapter-title">' +
    '<p class="chapter-place"></p><h1 id="chapter-title"></h1>' +
    '<p id="chapter-age" aria-live="polite">正在打开片段…</p>' +
    '<div id="chapter-scene"></div><div class="chapter-steps"></div>' +
    '<nav class="chapter-tools" aria-label="片段设置"><button type="button" class="text-btn" id="chapter-subtitles" aria-pressed="false">隐藏字幕</button>' +
    '<a href="?chapter=world">各国故事</a><a href="./">返回《忽然而已》</a></nav></section>';
  main.querySelector(".chapter-place").textContent=locationLabel(chapter);
  main.querySelector("#chapter-title").textContent=chapter.title;
  if(chapter.key==="nga"){
    const childhood=document.createElement("a");
    childhood.href="?chapter=nga-childhood";childhood.textContent="从出生看阿米娜的童年";
    main.querySelector(".chapter-tools").prepend(childhood);
  }

  const reader = main.querySelector(".chapter-reader");
  const host = document.getElementById("chapter-scene");
  const steps = main.querySelector(".chapter-steps");
  const age = document.getElementById("chapter-age");
  const toggle = document.getElementById("chapter-subtitles");
  toggle.onclick = () => {
    const hidden = reader.classList.toggle("without-subtitles");
    toggle.setAttribute("aria-pressed", String(hidden));
    toggle.textContent = hidden ? "显示字幕" : "隐藏字幕";
  };
  function step(label, action, primary = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = primary ? "primary" : "secondary";
    button.textContent = label;
    button.onclick = action;
    steps.append(button);
  }

  async function open() {
    const url = (isDhaka ? "./assets/dhaka-chapter.json" : "./assets/world-chapters/"+chapter.key+".json") + "?v=20261129-local-pages";
    const response = await fetch(url);
    if (!response.ok) throw Error("chapter");
    const sample = await response.json();
    const start = sample.atChoice;
    if (!Life.valid(start) || start.pending?.id !== cardId) throw Error("sample");
    const intro = sample.intro || start.log.find(event => event.sourceKey === sourceKey && event.kind === "event");
    if (!intro) throw Error("intro");
    let mounted, after, selected;
    function show(phase) {
      mounted?.destroy();
      steps.replaceChildren();
      const choice = phase === "choice";
      let state, event;
      if (phase === "intro") {
        event = intro;
        state = {...start, age:event.age, pending:null};
      } else if (choice) {
        state = start;
      } else if (phase === "result") {
        state = after;
        event = after.log.findLast(e => e.sourceKey === sourceKey && e.kind === "choice");
      } else {
        event = phase==="echo" ? sample.echoes[selected] : sample.laterScenes[selected];
        state = {...after, age:event.age, log:[...after.log,event]};
      }
      const model = LifeStageView.describe(state, event ? {event} : {});
      if (!choice) {
        model.items = [];
      }
      const phaseLabel = isDhaka?({intro:"回家",choice:"搬家前",result:"画车尾板",echo:"两年后",adult:"长大以后"})[phase]
        :({intro:"小时候",choice:"轮到你选择",result:"那一天",echo:"后来",adult:"多年以后"})[phase];
      age.textContent = (event?.age ?? state.age) + "岁 · " + phaseLabel;
      host.innerHTML = LifeStageView.frame();
      const frame = host.firstElementChild;
      if (choice) {
        start.pending.options.forEach((option, i) => {
          const note = document.createElement("span");
          note.id = "option-note-" + i;
          note.hidden = true;
          note.textContent = option.note;
          host.append(note);
        });
      }
      mounted = LifeStageView.mount(frame,{state,model,paused:false,
        onChoice(id) {
          if (!choice || !start.pending.options.some(o=>o.id===id && !o.disabled)) return;
          selected = id;
          after = Life.choose(start, id);
          show("result");
        },
        onReview() {}, onAction() {return false;}
      });
      if (phase === "intro") step(isDhaka?"到搬家那天":"继续", () => show("choice"), true);
      if (phase === "result") step(isDhaka?"去两年后":"继续", () => show("echo"), true);
      if (phase === "echo") step(isDhaka?"去十八岁":"继续", () => show("adult"), true);
      if (["result","echo","adult"].includes(phase)) step("再选一次", () => show("choice"), phase === "adult");
      if (phase === "adult") step(isDhaka?"从八岁重看":"从头重看", () => show("intro"));
      if (phase !== "intro") frame.focus({preventScroll:true});
    }
    show("intro");
    window.addEventListener("pagehide", e => { if (!e.persisted) mounted?.destroy(); }, {once:true});
  }
  open().catch(() => {
    age.textContent = "片段未能载入。";
    step("重新打开", () => location.reload(), true);
    toggle.hidden = true;
  });
})();
