/* Identify the recorded Nigerian childhood event, including its actual branch on replay. */
(() => {
  "use strict";
  const prefix="place-life-NGA-";
  const cues=new Map();
  function event(id,beat,caption) {
    cues.set(prefix+id,{beat,action:"event",caption});
  }
  function decision(id,beat,prompt,first,second) {
    const card=prefix+id;
    cues.set(card,{beat,action:"wait",caption:prompt});
    for(const [option,caption] of [["a",first],["b",second]])
      cues.set(prefix+"result-"+card+"-"+option,{beat,action:option,caption});
  }
  event("page-0","wrap","你攥着最小的白月亮，睡着了。");
  event("page-1","shoulder","换了个人抱，脸边还是熟悉的蓝布。");
  event("page-2","frying","这次只是空勺。你可没上当。");
  event("page-3","line","绕过半幅蓝布，你又看见了比西姨。");
  event("page-4","cup","问价的人还等着，你赶紧把杯口贴到耳边。");
  event("page-5","lost-seed","邻居一起身，那颗棋子就露了出来。");
  event("page-6","pinhole","小小的针眼，刚装得下比西姨的一只眼睛。");
  event("page-26","cradle-gate","门外有人叫比西。你也在布下睁开了眼。");
  event("page-27","tape","你把软尺绕在自己手腕上。");
  event("season-0-0","foot","蓝布放下来，白圈正好落在你的脚背上。");
  event("season-0-2","gourd","笃。门边的母鸡走远了。");
  event("season-0-3","return-seed","你把滚来的棋子送回木窝。");
  event("season-0-4","yam","摸了番薯再摸鼻子，你也沾上了泥。");
  event("season-0-5","stool","一张小凳，底下晃着四只脚。");
  decision("choice-0","hide","蓝布下面藏着两个人。怎么找？","你掀开一条缝，和表姐碰了碰鼻尖。","表姐先笑了。你连人带布一起抱住。");
  decision("choice-1","stall","摊主留出纸袋和空托盘，请你帮忙。","破掉的纸袋，成了你头上的帽子。","盘子从凳上推过去，有人郑重地跟你道谢。");
  decision("choice-2","ayo","姐姐等你坐下，旁边的孩子也想来。","棋子洒了。姐姐分给旁边的孩子，三个人一起数。","你让了座，第一圈由你指给他看。");
  decision("choice-7","rain-board","雨点打湿了一个棋窝。","你推不动，大人一人端一头。","一块蓝布撑了起来，棋还可以接着下。");
  decision("season-0-1","hawker","卖豆饼的人停下了。是谁在跟他打招呼？","这回他低下头，看见了你。","你挥布角，他举高手来跟你打招呼。");
  // These older regional pages have no stable event id. Require the exact passage;
  // for example an earlier, identically titled registration was for a different baby.
  const local=new Map([
    ["NGA/nga-birth",["收好你的那张小卡","两个孩子的生日只差一天","card-photo","两家人看着卡片，才知道两个生日只差一天。"]],
    ["NGA/nga-adire",["指尖下的一排小贝壳","原来贝壳是染出的花","cloth-shell","布翻过来。那颗小贝壳原来是染出来的。"]],
    ["NGA/nga-ayo",["最后一颗落在哪里","你先用手指护住了自己猜的那个窝","count","你伸手护住猜的那个木窝。"]],
    ["NGA/nga-clinic",["纸上还有一个日期","手上沾着面粉","calendar","你先认得日历上那个圈，才认得里面的数字。"]]
  ]);
  function shot(s,info) {
    if(s?.region!=="NGA"||!info||!["cradle","choice","response","scene"].includes(info.mode))return null;
    const age=info.eventAge??s.age;
    if(!Number.isInteger(age)||age<0||age>5)return null;
    let cue;
    if(info.sourceKey==="NGA/place-life")cue=cues.get(info.mode==="choice"?info.cardId:info.eventId);
    else {
      const row=local.get(info.sourceKey);
      if(row && row[0]===info.eventTitle && info.detail?.includes(row[1]))cue={beat:row[2],action:"event",caption:row[3]};
    }
    if(!cue)return null;
    return {...cue,age,sex:s.sex,residence:s.residence,s};
  }
  globalThis.NgaChildDirection=Object.freeze({shot});
})();
