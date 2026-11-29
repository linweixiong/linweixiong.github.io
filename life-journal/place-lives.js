/* 各地的日常、选择与实际作出的回答共用一套可回放的事件编号。 */
(() => {
  "use strict";
  const packs = new Map();
  const seasonsByPlace = new Map();
  const seasonById = new Map();
  const iso = s => CountryStories.isoOf(s);
  const key = s => iso(s) + "/place-life";
  const value = (line, s) => typeof line === "function" ? line(s) : line;
  function register(code, pack) {
    packs.set(code, pack);
    CountryStories.references.set(code + "/place-life", pack.source);
  }
  function seasons(code, bands) {
    const groups=bands.map(([min,max,items],band)=>({
      min,max,items:items.map(([title,text,options],i)=>{
        const id="place-life-"+code+"-season-"+band+"-"+i;
        const row={id,title,text,options};
        seasonById.set(id,row);
        return row;
      })
    }));
    seasonsByPlace.set(code,groups);
  }
  function seasonScenes(s, hasEvent, draw) {
    const bands=seasonsByPlace.get(iso(s)) || [];
    const band=bands.find(b=>s.age>=b.min && s.age<=b.max);
    if (!band) return [];
    const used=new Set(s.log.map(e=>e.id).filter(Boolean));
    const remaining=band.items.filter(e=>!used.has(e.id) && !Object.hasOwn(s.decisions,e.id));
    if (!remaining.length) return [];
    const yearsLeft=Math.min(103,band.max)-s.age+1;
    const index=band.items.length-remaining.length;
    const due=band.min+Math.floor((index+0.65)*(Math.min(103,band.max)-band.min+1)/band.items.length);
    // Spread the thread across this stage of life; a quiet year can receive the next installment early.
    let count=remaining.length>=yearsLeft ? Math.ceil(remaining.length/Math.max(1,yearsLeft)) : 0;
    if (!count && (!hasEvent && s.age>=due-1 || s.age>=due)) count=1;
    return remaining.slice(0,count).map((row,i)=>({id:row.id,title:value(row.title,s),text:value(row.text,s),
      sourceKey:key(s),kind:"event",at:Math.min(.95,(hasEvent ? .60 : .17)+(draw(s.seed,8810+i,s.age)%12)/100+i*.09)}));
  }
  function seasonChoice(s) {
    for (const scene of s.scenes) {
      const row=seasonById.get(scene.id);
      if (!row?.options || Object.hasOwn(s.decisions,row.id)) continue;
      return {id:row.id,title:scene.title,text:scene.text,type:"choice",category:"personal",sourceKey:key(s),
        options:row.options.map(([label,outcome],i)=>({id:i?"b":"a",label:value(label,s),note:"",outcome:value(outcome,s),effects:{}}))};
    }
    return null;
  }
  function active(s) {
    return s?.placeLifeVersion === 1 && s.age >= s.placeLifeFrom && packs.has(iso(s));
  }
  function scenes(s, seen, draw) {
    const rows = packs.get(iso(s)).scenes;
    const eligible = rows.map(([min,max,title,text], index) => ({
      min,max,title:value(title,s),text:value(text,s),index
    })).filter(row => row.min <= s.age && s.age <= row.max && !seen.has(row.title) &&
      !s.log.some(e=>e.id==="place-life-"+iso(s)+"-page-"+row.index));
    if (!eligible.length) return null;
    const soonest = Math.min(...eligible.map(row => row.max));
    const group = eligible.filter(row => row.max === soonest);
    const row = group[draw(s.seed, 7732, s.age) % group.length];
    return {id:"place-life-" + iso(s) + "-page-" + row.index, sourceKey:key(s), title:row.title, text:row.text};
  }
  function choice(s, draw) {
    const rows = packs.get(iso(s)).choices;
    let eligible = rows.filter(row => row[0] === s.age);
    // A previously saved, unanswered toy prompt may sit between two authored birthdays.
    if (!eligible.length && s.placeLifeFrom === 5 && s.age === 5) eligible = rows.filter(row => row[0] === 4);
    if (!eligible.length) return null;
    const row = eligible[draw(s.seed, 7733, s.age) % eligible.length];
    const [,title,text,...branches] = row;
    const id = "place-life-" + iso(s) + "-choice-" + rows.indexOf(row);
    if (Object.hasOwn(s.decisions,id)) return null;
    return {id,title:value(title,s),text:value(text,s),sourceKey:key(s),type:"choice",category:"personal",
      options:branches.map(([label,result,echo], index) => ({id:index ? "b" : "a",label:value(label,s),
        note:"",outcome:value(result,s),effects:{},...(echo ? {follow:{after:echo.after,
          id:id+"-echo-"+index,title:value(echo.title,s),text:value(echo.text,s)}} : {})}))};
  }
  globalThis.PlaceLives = Object.freeze({packs,seasonsByPlace,register,seasons,seasonScenes,seasonChoice,active,scenes,choice,key,iso});
})();
