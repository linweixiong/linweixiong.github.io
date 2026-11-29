/* Film inserts show a physical object in this event. An unillustrated moment is
   typeset in the life journal; its age or category never supplies a cast. */
(() => {
  "use strict";
  const objects=[
    ["letter",/信封|回信|家书|信纸|明信片|一封信|那封信|这封信|写信|寄信|来信|寄来的信/],
    ["mending",/补丁|针脚|针线|缝补|针孔|缝衣|衣服.{0,5}缝/],
    ["keys",/钥匙(?:串|孔|齿)?/],
    ["schoolbook",/练习本|作业本|习题册|课本|错题本|笔记本|练习册/],
    ["clinic",/听诊器|听诊|医生.{0,6}(?:检查|出诊|问诊)|(?:门诊|诊室|复诊).{0,5}(?:医生|检查)/],
    ["rail",/火车票|铁路车票|站台边|月台边|站台.{0,8}(?:车厢|铁轨|列车)|铁轨/],
    ["accounts",/账本|账簿|记账本|收支账|家庭账册|账页/],
    ["tools",/扳手|螺母|螺帽/],
    ["packing",/行李袋|旅行包|旅行袋|收拾行李|打开行李|打包行李/],
    ["photos",/相片背面|照片背面|照片的背面|照片翻过来|翻过照片|一叠旧照/],
    ["window",/窗灯|窗前的灯|窗边的灯|窗台.{0,6}(?:灯|烛)|窗口.{0,4}灯光/]
  ];
  const directory="event-inserts/";
  function subject(text){
    for(const sentence of String(text||"").split(/[。！？；，]/u)){
      for(const [key,pattern] of objects){
        const match=sentence.match(pattern);
        if(match&&!/(?:没有|没带|并无|找不到|丢失的|丢了|忘带|忘拿|不用|不必|没去|不去|没能|取消|如果|要是|从未|从来没)[^，。]{0,9}$/u.test(sentence.slice(0,match.index)))return key;
      }
    }
    return null;
  }
  const localObjects={
    BRA:["cordel",/绳线小册|木刻小册|诗册|绳挂文学|科尔德尔/],
    IDN:["batik",/蜡染布|蜡染花布|蜡染图案|蜡染花样/],
    NGA:["adire",/adire|靛染布|靛蓝布|蓝染布|靛蓝披巾|防染布/i],
    BGD:["loom",/织机|织布机|木梭|织布梭/]
  };
  const illustrations=[
    ["boat",/纸船|玩具船|木船|折船/],["wheel",/木轮|玩具车|掉下的轮子/],
    ["ball",/布球|足球|皮球|球门/],["letter",/信笺|邮票/],
    ["pencil",/铅笔|笔尖|画笔/],["book",/书本|图册|书页|课本/],
    ["bell",/风铃|铃铛|门铃/],["bird",/一只小鸟|一只鸟|纸鸟/],
    ["bowl",/饭碗|空碗|瓷碗|一只碗/],["bag",/布袋|帆布包|背包|书包/],
    ["ticket",/车票|票根/],["cloth",/布巾|方巾|碎布|桌布/],
    ["chair",/椅子|木椅|空椅|藤椅/],["clock",/挂钟|闹钟|钟面/],
    ["lamp",/一盏灯|灯芯|油灯/],["leaf",/落叶|叶片|一片叶|一片树叶/],
    ["coin",/零钱|硬币|铜钱/],["tool",/钳子|扳手/]
  ];
  const moments=new Map([
    ["先缝袋子上的扣子","pouch"],["一粒扣子，两种用法","pouch"],
    ["装针的那块布","buttons"],["衣襟上的旧扣子","buttons"],
    ["打一个能解开的结","wrapped-bowl"],["碗底藏着什么","wrapped-bowl"],["把东西稳稳送到","wrapped-bowl"],
    ["桌角那道补了又补的口子","tablecloth"],["换块桌布，还是再缝一次","tablecloth"],
    ["多摆了两只碗","supper"],["有人接上了下一句","rain"],
    ["一小瓶贴了签的汁","apple-bottle"]
  ]);
  const localCards={
    "story-chapter-child-night":"bedtime","story-chapter-child-school":"school-return",
    "story-chapter-teen-freedom":"teen-outing",
    "local-FRA-ly-last-basket":"lyon-baskets","local-EGY-irrigation-notes":"canal",
    "local-IDN-idn-rain-record":"rain-gauge","local-BRA-bra-pack-list":"vegetable-crates",
    "local-BRA-bra-batch":"bean-pot","local-MEX-crooked-flower":"tile",
    "local-JPN-tea-parcel":"teapack","local-JPN-paper-last-sheet":"paper",
    "local-DEU-de-press":"press","local-JPN-canal-notes":"canal-japan",
    "local-DEU-de-reunion":"photo-negative","local-JPN-workshop-lunch":"sewing-machine",
    "local-BRA-bra-share-verse":"cordel","local-IDN-idn-batik-cloth":"batik",
    "local-NGA-nga-indigo-wrapper":"adire","local-BGD-bd-loom-delay":"loom"
  };
  const results=new Map([
    ["单留一筐，和邻居慢慢尝","apple-basket"],["一起倒进去，赶上这一轮分装","apple-mix"],
    ["陪孩子把这个故事接完","bedtime-tell"],["把开头记下，约好明晚来接","bedtime-note"],
    ["陪孩子整理好经过，自己去说","school-explain"],["同孩子一起去听双方说完","school-listen"],
    ["一起画清途中的折返点","teen-route"],["约一个碰面的地点和时辰","teen-meet"]
  ]);
  // A present-day object in a verified frame still needs to fit its event year.
  const earliest={"frame-014":1960,"frame-017":1980,"frame-021":1970,"frame-077":2016,
    "frame-080":1980,"frame-097":1975,"frame-101":1980,"frame-104":1970,"frame-109":1980,
    "frame-114":1980,"frame-134":1970,"frame-149":1980,"frame-159":2013,"frame-164":1990,
    "frame-168":2008,"frame-175":1990};
  const placeLife=info=>info?.openingInsert===true || /\/place-life$/.test(info?.sourceKey||"") ||
    [info?.cardId,info?.eventId].some(id=>id?.startsWith("place-life-"));
  function resolve(info,active,s={}){
    if(info.items?.some(i=>i.id==="__ledger"))return "accounts";
    if(info.mode==="farewell"||info.items?.some(i=>i.id==="__note"))return "journal";
    if(placeLife(info))return globalThis.PlaceArt?.identify(s,info)||"journal";
    if(info.mode==="response"&&results.has(info.eventTitle))return results.get(info.eventTitle);
    const chosen=active&&info.items?.find(i=>i.id===active&&!i.id.startsWith("__"));
    const words=[chosen?.fullLabel||chosen?.label,info.eventTitle,info.detail].filter(Boolean);
    if(info.mode==="choice"&&Object.hasOwn(localCards,info.cardId))return localCards[info.cardId];
    const frame=globalThis.LifeStoryFrames?.get(info);
    if(frame==="frame-172"&&s.sex!=="female")return "buttons";
    if(frame&&(!earliest[frame]||s.birthYear+(info.eventAge??s.age)>=earliest[frame]))return "story-frames/"+frame;
    const exact=moments.get(info.eventTitle);
    if(exact)return exact;
    const local=localObjects[s.region];
    if(local&&words.some(text=>local[1].test(text)))return local[0];
    // A branch can name a different object from the initial dilemma.
    for(const wordsHere of words){const key=subject(wordsHere);if(key)return key;}
    for(const wordsHere of words){const found=illustrations.find(([,re])=>re.test(wordsHere));if(found)return "study-"+found[0];}
    return "journal";
  }
  const paperFont='"Kaiti SC",KaiTi,STKaiti,"Songti SC",SimSun,"Noto Serif CJK SC",serif';
  const leafLayouts=new WeakMap();
  function linesOf(ctx,text,width) {
    const lines=[];
    for(const paragraph of text.split(/\n+/)){
      let row="";
      for(const word of paragraph.match(/[\p{Script=Latin}\p{M}\d]+(?:[-’'][\p{Script=Latin}\p{M}\d]+)*|./gu)||[]){
        if(row && ctx.measureText(row+word).width>width && !/^[。！？，、：；」』）》]/u.test(word)){
          lines.push(row.trimEnd());row="";
        }
        if(row||word.trim())row+=word;
      }
      if(row)lines.push(row);
    }
    return lines;
  }
  function pageLayout(ctx,info,s) {
    if(leafLayouts.has(info))return leafLayouts.get(info);
    const age=info.eventAge??s.age;
    const title=info.eventTitle||info.caption||"";
    let text=info.detail||info.caption||"";
    if(globalThis.LifeDesk)text=LifeDesk.moneyText(s,text);
    ctx.font="600 28px "+paperFont;
    const titles=linesOf(ctx,title,218);
    ctx.font="23px "+paperFont;
    const prose=linesOf(ctx,text===title?"":text,218);
    const location=globalThis.LifeWorld?.place?.(s.region,s.birthYear);
    const here=location?.country||s.origin?.country||"";
    const layout={titles,prose,age,here};
    leafLayouts.set(info,layout);
    return layout;
  }
  function shoeSketch(ctx) {
    // Two outlines and the loose seam mentioned in the child's recollection.
    function shoe(x,y,size,tilt,worn) {
      ctx.save();ctx.translate(x,y);ctx.scale(size,size);ctx.rotate(tilt);
      ctx.strokeStyle="#71513b";ctx.lineWidth=1.8;
      ctx.beginPath();ctx.moveTo(1,0);ctx.bezierCurveTo(0,-10,0,-19,4,-24);
      ctx.bezierCurveTo(12,-18,18,-11,29,-17);ctx.lineTo(38,-24);
      ctx.bezierCurveTo(46,-20,47,-10,68,-7);ctx.bezierCurveTo(82,-5,81,3,76,5);
      ctx.bezierCurveTo(53,12,24,10,2,6);ctx.closePath();ctx.stroke();
      ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(3,1);ctx.bezierCurveTo(25,5,56,9,78,1);
      ctx.moveTo(6,-19);ctx.bezierCurveTo(16,-12,19,-8,31,-13);
      ctx.moveTo(36,-19);ctx.lineTo(46,-12);ctx.moveTo(39,-15);ctx.lineTo(49,-9);ctx.stroke();
      if(worn){ctx.beginPath();ctx.moveTo(5,-9);ctx.lineTo(12,-7);ctx.lineTo(10,-3);ctx.lineTo(15,-4);
        ctx.moveTo(7,-6);ctx.lineTo(4,-3);ctx.moveTo(14,-7);ctx.lineTo(18,-5);ctx.stroke();}
      ctx.restore();
    }
    shoe(26,0,.80,-.17,false);shoe(1,23,1.14,-.09,true);
  }
  function ink(ctx,x,y,text,font,color) {
    ctx.font=font+" "+paperFont;ctx.fillStyle=color;ctx.fillText(text,x,y);
  }
  // A synchronous paper backing for the first frame, including offline reads.
  // Its fold and margins share the finished journal's 600 × 300 coordinates.
  function paperBacking(ctx){
    ctx.save();
    ctx.fillStyle="#704b31";ctx.fillRect(0,0,600,300);
    const edges=new Path2D("M0 6 Q9 0 26 0 H260 Q281 0 300 10 Q316 0 341 0 H580 Q597 0 600 7 V290 Q590 297 573 295 Q344 282 319 293 L300 300 Q277 283 253 285 Q120 290 16 296 Q5 295 0 292Z");
    ctx.fillStyle="#bb8d5b";ctx.fill(edges);
    const face=new Path2D("M2 6 Q10 1 27 1 H259 Q282 0 300 10 Q318 0 339 1 H579 Q592 0 598 7 L597 281 Q589 289 573 287 Q469 280 371 278 Q323 278 301 292 Q281 280 254 279 Q130 283 16 289 Q7 290 2 285Z");
    ctx.clip(face);
    const paper=ctx.createLinearGradient(0,0,600,0);
    for(const [at,colour] of [[0,"#cb9b67"],[.06,"#e8bc88"],[.35,"#f3d2a2"],[.47,"#e9bb86"],
      [.497,"#ba8857"],[.502,"#a77649"],[.509,"#d4a573"],[.55,"#eac18e"],[.79,"#f1cfa0"],[1,"#dfb07a"]])paper.addColorStop(at,colour);
    ctx.fillStyle=paper;ctx.fillRect(0,0,600,300);
    const shade=ctx.createLinearGradient(0,0,0,300);
    shade.addColorStop(0,"#a96e3729");shade.addColorStop(.24,"#ffebbe0c");
    shade.addColorStop(.8,"#f2dfb600");shade.addColorStop(1,"#995f3529");
    ctx.fillStyle=shade;ctx.fillRect(0,0,600,300);
    ctx.restore();
  }
  function drawLeaf(info,s,art,key) {
    const {ctx}=art;
    ctx.save();
    const {titles,prose,age,here}=pageLayout(ctx,info,s);
    const waitingChoice=key==="chapter-wait"&&info.mode==="choice";
    ctx.globalCompositeOperation="multiply";
    // Each leaf has its own baseline, margin and fold. The controls live outside the paper.
    ctx.save();ctx.transform(1,.014,-.013,1,32,0);
    ink(ctx,5,42,[here,Number.isFinite(age)?age+(info.recollected?"岁那年":"岁"):""].filter(Boolean).join("  ·  "),"19px","#704122");
    ctx.strokeStyle="#a88155";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(6,53);ctx.lineTo(231,53);ctx.stroke();
    const titleLines=waitingChoice?3:4;
    titles.slice(0,titleLines).forEach((line,i)=>ink(ctx,5,99+i*34,
      waitingChoice&&i===titleLines-1&&titles.length>titleLines?line+"…":line,"600 28px","#54341f"));
    if(info.eventTitle==="认人的鞋" && /鞋/.test(info.detail)){
      ctx.save();ctx.translate(65,193);shoeSketch(ctx);ctx.restore();
    }else if(key.startsWith("study-") && titles.length<4){
      art.prop(key.slice(6),125,238,titles.length>2?76:97,-.04,.80);
    }
    if(s.name&&key!=="chapter-wait")ink(ctx,5,258,s.name,"17px","#77513a");
    ctx.restore();
    ctx.save();ctx.transform(1,-.017,.009,1,333,0);
    // Keep the body inside the right leaf even when the last sentence continues.
    const maxLines=waitingChoice?5:8;
    prose.slice(0,maxLines).forEach((line,i)=>{
      const excerpt=i===maxLines-1&&prose.length>maxLines?line.replace(/[，。；、：]$/u,"")+"…":line;
      ink(ctx,4,56+29*i,excerpt,"23px","#443022");
    });
    ctx.restore();ctx.restore();
  }
  function draw(info,s,art,t,v,active,key){
    if(key.startsWith("plate-")){
      globalThis.PlaceArt.paint(art.ctx,key,info,t,v);
      return;
    }
    const illustration=key.startsWith("study-"),path=key.includes("/")?key:directory+(illustration?"journal":key);
    const {ctx,backdrop,canPaint}=art;
    const item=info.items?.find(i=>i.id===active),acting=Boolean(item&&!item.id.startsWith("__"));
    const index=acting?info.items.indexOf(item):0;
    const direction=index%2?1:-1;
    const age=info.eventAge??s.age;
    const onPaper=key==="journal"||illustration;
    const zoom=onPaper?1:1+.075*v,drift=(onPaper||info.reducedMotion||info.paused)?0:Math.sin(t*.3)*.6;
    backdrop(path,(onPaper?0:direction*v*10)+drift,zoom);
    if(!canPaint(path)){
      waitingPage(info,s,art,key);
      return;
    }
    if(key==="story-frames/frame-039"){
      const oldYear=Number.isInteger(s.birthYear)&&Number.isFinite(age)?s.birthYear+Math.min(23,Math.max(0,age-1)):null;
      const inscription=oldYear?oldYear+"·05·12":"05·12";
      ctx.save();ctx.translate((600-600*zoom)/2+direction*v*10+drift,(300-300*zoom)/2);
      ctx.scale(zoom,zoom);ctx.translate(264,91);ctx.rotate(-.14);
      ctx.font='bold 18px "Journal Pixel", monospace';
      ctx.fillStyle="#d09965";ctx.fillText(inscription,0,1);
      ctx.fillStyle="#543027";ctx.fillText(inscription,0,0);ctx.restore();
      return;
    }
    if(onPaper)drawLeaf(info,s,art,key);
  }
  function waitingPage(info,s,art,key="chapter-wait"){
    paperBacking(art.ctx);
    drawLeaf(info,s,art,key);
  }
  globalThis.EventInserts=Object.freeze({resolve,draw,placeLife,waitingPage});
})();
