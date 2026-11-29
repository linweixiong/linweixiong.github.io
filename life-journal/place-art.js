/* Object close-ups for the local life stories. Each subject is keyed to the
   actual wording of one country's scene and has its own silhouette and light. */
(() => {
  "use strict";
  // Each cue is a reviewed passage about THIS object and its state. A bare
  // object name also occurs in absences, drawings, old photos and comparisons.
  const subjects={
    CHN:[["plate-sugar",/糖公鸡举到太阳底下|举起凉透的糖公鸡/],
      ["plate-ladle",/外公带的却是一把小铜勺/]],
    IND:[["plate-post",/亲戚的问候写满了明信片背面|全家轮着读从外邦寄来的明信片/],
      ["letter",/信纸开头挤得很满/]],
    IDN:[["batik",/姨妈把蜡染布晾到窗外|到爪哇亲友的小作坊看蜡染|院里晾了一排刚擦过雨的花布/]],
    PAK:[["plate-sketch",/画了孔雀尾板的纸样摊在院里/],
      ["plate-truck",/尾板上一只蓝鸟正对着窗口|一只孔雀露出半张脸/]],
    BGD:[["loom",/门边的摇篮正好听得见织机声|看达卡近郊的织户在织机上做图案/],
      ["plate-weave",/指一朵菱花让你数角|姨婆举起贾姆达尼织样|亲友借来的贾姆达尼织样/]],
    JPN:[["plate-cracked",/仙贝一碰袋口就碎了一角/],
      ["plate-empty-bag",/仙贝纸袋给你玩|那包仙贝吃空以后/],
      ["plate-senbei",/从草加带来手烤仙贝|一盒完整仙贝|她又拿出两片仙贝|他又拿出两片仙贝/]],
    NGA:[["plate-moon-pouch",/把蓝布缝成放棋子的袋子/],
      ["plate-one-moon",/布上有个圆圆的白圈/],
      ["plate-moons",/边上有三圈一大一小的白月亮|三圈白月亮的位置又能一个个指给人看了|亲友翻出你小时候那块 àdìrẹ/],
      ["plate-earth-ayo",/在土地上挖两排 ayo 棋窝/],
      ["plate-hat-bags",/把破袋折成纸帽戴给你/],["plate-tray",/把盘子从凳子上推过去/],
      ["plate-bags-tray",/把不烫的纸袋和空托盘放到一边/],
      ["plate-ayo",/把约鲁巴 ayo 木棋盘搬到门口|摆开约鲁巴 ayo 棋盘|姐姐刚摆好 ayo 木盘|一人端一头，把这局没走完的棋端到屋里/],
      ["plate-akara",/一袋豆饼多一枚|合钱买豆饼，纸袋里偏偏多一枚/]],
    EGY:[["plate-basket",/倒空篮子让你玩|躲在篮后面「咚」了一声|邻居纳比勒提篮来送饼，你爱把篮子当鼓/],
      ["plate-bread",/早上送来的 baladi 扁面包还冒着热气|买 baladi 饼回来的人一进门/]],
    BRA:[["plate-pastel",/圣保罗的露天市集卖 pastel 炸馅饼|带给你一个 pastel，反复抱歉不热了|数不清炸了多少个 pastel/]],
    FRA:[["plate-puppet",/手套木偶吉尼奥尔举到你摇篮边|操偶人举着吉尼奥尔鞠躬|端着一只叫吉尼奥尔的手套木偶|玛戈举着吉尼奥尔问好/]],
    DEU:[["plate-empty-bag",/装过混合糖的空纸袋吹鼓/],
      ["plate-sweets",/要一袋 gemischte Tüte，混合糖/]],
    MEX:[["tile",/墙上一朵蓝花是她画的/],["plate-dish",/完好的塔拉韦拉陶盘/]]
  };
  function identify(state,info){
    const rules=subjects[({chengdu:"CHN",lyon:"FRA"})[state.region]||state.region]||[];
    // The narration supplies the subject. A hypothetical alternative printed on a
    // button must never substitute for an object in the illustration.
    const text=String(info.detail||"");
    for(const [key,pattern] of rules){
      if(pattern.test(text))return key;
    }
    return null;
  }

  const grounds={
    sugar:["#63402d","#d4a766"],ladle:["#514646","#9c8980"],post:["#384643","#aa9f73"],
    truck:["#1f403f","#46837a"],weave:["#4b3541","#ab8782"],senbei:["#685046","#d5b580"],
    moons:["#403e4c","#b7a287"],basket:["#77614e","#ba986a"],"moon-pouch":["#343b4d","#ad9a76"],
    "one-moon":["#353e5a","#9f8e76"],"earth-ayo":["#745039","#ae8560"],"empty-bag":["#535058","#baaa89"],
    "hat-bags":["#784f3b","#c9a880"],"bags-tray":["#785c50","#c5ab90"],tray:["#785c50","#c5ab90"],
    sketch:["#775b4c","#b69d76"],cracked:["#675144","#cfb384"],
    ayo:["#44364b","#96704d"],akara:["#64412b","#bd8243"],bread:["#865d43","#d9b781"],
    pastel:["#58474a","#c39c78"],puppet:["#44343f","#9a5b4a"],sweets:["#435861","#a8ada6"],dish:["#825d4d","#c4a482"]
  };
  function paint(ctx,key,info,t,v){
    const name=key.slice(6),[dark,light]=grounds[name];
    const still=info.paused||info.reducedMotion;
    const phase=still?0:Math.sin(t*.51);
    ctx.save();
    const bg=ctx.createLinearGradient(10,292,559,0);bg.addColorStop(0,dark);bg.addColorStop(1,light);
    ctx.fillStyle=bg;ctx.fillRect(0,0,600,300);
    // Flecks break up flat colour like a printed or painted pixel background.
    for(let i=1;i<=280;i++){
      const x=(i*163+i*i*7)%599,y=(i*53+i*i*3)%299;
      ctx.fillStyle=i%2?"#f3e6b30e":"#1e102912";ctx.fillRect(x,y,1+i%4,1+(i%5===0));
    }
    ctx.translate(299+phase*1.3,156+phase*.45);
    const scale=1.03+v*.06;ctx.scale(scale,scale);
    const shape=(d,fill,stroke="#523d36",width=2)=>{
      const p=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(p);}
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.lineJoin="round";ctx.lineCap="round";ctx.stroke(p);}
    };
    const oval=(x,y,rx,ry,c,rot=0)=>{
      ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
    };
    const stroke=(d,c,w=2)=>shape(d,null,c,w);
    const shadow=(x,y,rx)=>{oval(x+3,y+2,rx,rx*.13,"#221b2828");oval(x,y,rx*.8,rx*.084,"#271e2d3d");};
    function speckle(cx,cy,rx,ry,cols,num){
      for(let i=1;i<=num;i++){
        const a=i*2.4,r=Math.sqrt(i/(num+1));
        oval(cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,1.4+i%3,.7+i%2,cols[i%cols.length],a);
      }
    }
    switch(name){
      case "moon-pouch":{
        shadow(7,72,91);
        shape("M-42 -62 Q-30 -54 -18 -61 Q0 -66 14 -59 L38 -65 L33 -44 Q46 -28 69 8 Q85 42 62 60 Q30 81 -30 71 Q-78 66 -75 32 Q-69 1 -42 -42Z","#344b76","#262e4e",3);
        stroke("M-45 -42 Q-6 -32 35 -45 M-44 -39 Q-62 -35 -82 -7 M35 -44 Q61 -48 74 -21","#cfb999",3);
        stroke("M-60 23 Q-69 51 -40 60 M57 14 Q72 42 50 56","#69738a",2);
        for(let j=0;j<15;j++)stroke("M"+(-53+j*7)+" "+(62+Math.sin(j*.22)*7)+" l3 1","#85869b",1);
        stroke("M-23 17 Q-24 1 -8 -4 Q10 -10 20 2 Q31 15 20 28 Q8 40 -8 33 Q-20 30 -23 17Z","#e2d8bb",4);
        break;
      }
      case "earth-ayo":{
        ctx.scale(1.12,1.12);
        for(let i=0;i<110;i++){const x=(i*41%306)-154,y=(i*77%130)-66;oval(x,y,2+i%4,.6+i%2,i%3?"#b18b66":"#775940",.3);}
        for(let row=0;row<2;row++)for(let i=0;i<6;i++){
          const x=-126+50*i+row*5,y=-26+row*49+Math.sin(i*2+row)*3;
          oval(x,y+3,20+i%3,13,"#c49b70",-.08);oval(x,y,19,11,"#70513b",-.12);oval(x+2,y+2,14,8,"#876348",-.08);
        }
        break;
      }
      case "one-moon":{
        // Tight crop of the moving cradle cloth: only the ring in this passage is visible.
        shape("M-328 -142 Q-173 -99 -89 -155 Q3 -101 130 -150 L314 -135 L309 80 Q198 43 104 82 Q-19 123 -121 63 Q-206 21 -322 43Z","#2d4779","#243550",3);
        for(const x of [-203,-46,148]){stroke("M"+x+" -127 q-37 67 -6 126 t12 48","#455d84",5);}
        stroke("M-56 -4 Q-58 -43 -18 -55 Q24 -70 53 -41 Q87 -9 62 22 Q40 56 -6 54 Q-47 48 -56 -4Z","#e4dfcb",7);
        stroke("M-320 37 Q-211 14 -117 57 Q-14 117 100 77 T310 73","#919fb0",1.7);
        break;
      }
      case "hat-bags":
      case "bags-tray":
      case "tray":{
        if(name!=="hat-bags"){
          const x=name==="tray"?0:60;
          shadow(x,45,114);ctx.save();ctx.translate(x,0);
          shape("M-117 -32 L72 -55 Q81 -55 84 -49 L124 20 Q126 28 116 30 L-82 57 Q-91 58 -94 49 L-122 -20 Q-126 -30 -117 -32Z","#927f68","#574d45",2);
          shape("M-111 -21 L72 -43 L108 18 L-83 44Z","#bba995","#dccbb0",3);ctx.restore();
        }
        if(name!=="tray"){
          ctx.save();ctx.translate(name==="hat-bags"?54:-91,-3);shadow(0,49,58);
          for(const [x,y] of [[16,-7],[-17,0]]){
            shape("M"+(x-23)+" "+(y-47)+" l34 -6 18 13 -3 77 -33 5 -17 -12Z","#be936c","#795d47",2);
            shape("M"+(x-22)+" "+(y-46)+" l34 -5 15 9 -35 6Z","#80654d","#d6b48b",2);
          }
          ctx.restore();
        }
        if(name==="hat-bags"){
          ctx.save();ctx.translate(-79,12);shadow(0,36,64);
          shape("M-58 21 L-10 -47 L53 13 L61 33 L-60 38Z","#c7a176","#795a41",2);
          shape("M-52 15 L50 9 L55 25 L-55 30Z","#dcc29b","#9e7a59");
          stroke("M-10 -44 L5 8 M8 29 l5 -8 4 6 5 -4","#9d7551");ctx.restore();
        }
        break;
      }
      case "empty-bag":{
        shadow(0,67,92);
        shape("M-83 -49 L-53 -65 L71 -52 L91 -32 L70 59 L-57 71 L-88 45Z","#ceb38e","#806954",2);
        shape("M-83 -49 L-52 -58 L70 -50 L83 -34 L52 -20 L-52 -28Z","#8b755e","#ddc49d",2);
        shape("M-84 -47 L-51 -27 L52 -18 L88 -32 L69 58 L-57 68Z","#d8bd97","#947a61",1.7);
        stroke("M-50 -24 L-36 57 L-53 65 M53 -14 L50 48 L66 57","#b39a78",2);break;
      }
      case "sketch":{
        shadow(0,77,143);ctx.rotate(-.05);
        shape("M-153 -78 L144 -74 L151 72 L-147 82Z","#cfbb94","#a78c67",2);
        stroke("M-126 -55 L123 -54 L128 49 L-126 58Z","#a08767",1);
        stroke("M-90 38 Q-45 9 -12 -7 Q9 -31 25 -13 Q38 5 59 -5 Q69 -13 62 -23 Q59 -34 68 -38 Q83 -42 87 -33 L99 -29 L85 -26 Q91 -5 76 9 Q58 27 26 13 Q-12 8 -52 33 Z","#4f665e",3);
        for(let i=0;i<4;i++){const x=-76+i*21,y=31-i*11;stroke("M"+x+" "+y+" q-9 -14 2 -16 q12 4 -2 16Z","#5e746b",2);}
        stroke("M64 -39 l-6 -8 M68 -41 l-3 -9 M72 -42 l1 -7","#6e7c6e",1.4);break;
      }
      case "cracked":{
        shadow(9,48,102);ctx.rotate(-.12);
        const broken="M63 -47 L44 -26 L53 -18 L40 -4 L63 -5 L81 1 L99 -9 Q105 20 80 38 Q54 62 6 62 Q-52 65 -80 42 Q-109 21 -101 -15 Q-92 -53 -44 -61 Q12 -74 63 -47Z";
        shape(broken,"#cd9c56","#825e39",3);ctx.save();ctx.clip(new Path2D(broken));speckle(0,0,97,57,["#9b703e","#e2bf79","#bd8746"],125);ctx.restore();
        stroke("M61 -46 L43 -26 L52 -18 L38 -3 L63 -4 L82 2 L98 -8","#efce8a",3);
        shape("M87 -54 L108 -38 L117 -20 L103 -9 L80 -5 L76 -16 L67 -21Z","#c4914f","#946e40",2);
        break;
      }
      case "sugar":{
        shadow(0,85,144);
        stroke("M-165 73 L136 32","#76492c",6);stroke("M-165 71 L135 31","#d7ad71",3);
        const c="M-106 42 Q-96 16 -85 8 Q-89 -31 -50 -41 Q-56 -58 -45 -62 L-38 -53 L-30 -67 L-22 -55 L-15 -64 Q0 -60 -5 -45 L15 -37 L-3 -30 Q-9 -3 12 2 Q58 15 106 -55 Q115 -59 108 -38 Q135 -59 141 -53 Q125 -14 88 6 Q131 -4 137 2 Q109 34 60 31 Q34 61 -10 53 L-11 66 L8 68 M-35 47 L-38 63 L-25 67";
        stroke(c,"#603a24",9);stroke(c,"#cc831e",6);stroke(c,"#ffca55",2);
        stroke("M-82 7 Q-65 -5 -56 -29 M-64 25 Q-39 35 -23 2 Q-10 40 16 34 Q43 30 78 4 M-34 -39 L-27 -38","#a7651f",3);break;
      }
      case "ladle":{
        shadow(-30,39,147);ctx.rotate(-.27);
        shape("M-60 13 Q-44 0 -23 -7 L159 -26 Q167 -26 168 -20 L163 -14 L-18 9 L-47 29 Z","#a9683c");
        stroke("M-21 -3 L155 -22","#efba76",3);oval(-70,18,59,32,"#704531",.1);
        oval(-70,14,59,29,"#d99856",.1);oval(-71,10,51,23,"#875536",.1);
        stroke("M-117 9 Q-114 -11 -82 -12 M-108 22 Q-80 41 -44 22","#edb780",3);break;
      }
      case "post":{
        shadow(1,81,151);ctx.rotate(-.10);
        shape("M-149 -75 L144 -71 L148 80 L-148 75Z","#d8bc88","#74634e");
        stroke("M-5 -50 L-5 53","#a48c68",1);shape("M91 -54 H128 V-26 H91Z","#a28764","#947654",2);
        for(let i=0;i<4;i++)stroke("M25 "+(2+13*i)+" L126 "+(2+13*i),"#b19a76",1.2);
        stroke("M-127 -38 Q-111 -39 -103 -35 T-80 -36 M-130 -20 Q-116 -27 -107 -22 T-80 -22 T-44 -22 M-130 -5 Q-118 -11 -109 -8 T-83 -9 T-49 -8","#7a6349",1.5);
        stroke("M-150 68 L-133 62 L-129 74","#b69a75",1);break;
      }
      case "truck":{
        shadow(0,84,167);
        shape("M-162 -71 L162 -76 L162 72 L-162 75Z","#295656","#303d3e",5);
        shape("M-149 -60 L151 -65 L151 58 L-149 63Z","#bf6843","#d9ac5d",4);
        shape("M-135 -51 L138 -55 L138 47 L-135 52Z","#416361","#f1c36c",3);
        for(let i=0;i<7;i++){const x=-116+i*38;oval(x,-47,7,4,"#df9970");oval(x,44,8,3,"#e9b375");}
        stroke("M-119 25 Q-100 -31 -69 -14 T-9 -9 T54 -15 Q92 -39 119 12","#cfbb72",4);
        for(let i=0;i<2;i++){const x=-100+i*205,y=2;
          for(let k=0;k<5;k++)oval(x+Math.cos(k*1.26)*6,y+Math.sin(k*1.26)*6,5,3,"#e6a48a",k*1.26);
          oval(x,y,3,3,"#f5d98d");}
        shape("M-72 29 Q-42 -1 -19 -15 Q4 -29 19 -15 Q33 0 49 -7 Q56 -9 51 -17 Q46 -26 53 -31 Q63 -39 71 -32 L78 -26 L68 -25 Q77 -5 59 9 Q40 24 15 9 Q-12 6 -51 32Z","#4b94ab","#e9ce82",2);
        for(let i=0;i<4;i++){const x=-54+i*14,y=24-i*8;oval(x,y,7,4,"#d8b269",-.5);oval(x+1,y,3,2,"#36516f",-.5);}
        oval(64,-30,1.9,2,"#263c54");
        for(const x of [-165,145]){shape("M"+x+" -12 h18 v14 h-18Z","#af8263","#51493d");}
        break;
      }
      case "weave":{
        shadow(0,68,146);
        shape("M-144 -56 Q-44 -72 72 -58 L156 -31 L131 68 Q27 57 -94 76Z","#d4bb97");
        for(let i=0;i<29;i++)stroke("M"+(-135+i*9)+" -53 l36 116","#a98f734c",.8);
        for(let j=0;j<3;j++)for(let i=0;i<7;i++){const x=-115+i*35+j*6,y=-35+j*33+(i%2)*5;
          shape("M"+x+" "+y+" l8 -7 10 6 -8 8Z","#8e6b62",null);}
        break;
      }
      case "senbei":{
        shadow(6,59,149);
        for(const [x,y,r] of [[-63,5,.14],[52,-15,-.18]]){
          oval(x,y+6,64,44,"#98612e",r);oval(x,y,65,43,"#c9974f",r);
          speckle(x,y,57,36,["#9f6c37","#b07938","#dab16e","#ede0a8"],92);
          stroke("M"+(x-33)+" "+(y-20)+" q20 -9 38 -6","#e2bd77",2);
        }break;
      }
      case "moons":{
        shadow(3,65,139);
        shape("M-145 -62 Q-80 -55 -30 -68 Q36 -78 147 -55 L134 40 L117 64 Q17 46 -49 65 L-139 47Z","#243e66","#34324c",2);
        shape("M-145 -62 Q-80 -55 -30 -68 Q-62 -46 -68 39 L-49 65 L-139 47Z","#2e4a74",null);
        for(let i=0;i<34;i++)stroke("M"+(-137+i*8)+" -53 l-5 92","#59789032",1);
        for(const [x,y,rx,ry] of [[-94,10,21,16],[-21,19,14,12],[51,6,10,9]]){
          const dots=[];for(let j=0;j<41;j++){const a=j*Math.PI/20;dots.push([x+Math.cos(a)*(rx+1.5*Math.sin(j*4)),y+Math.sin(a)*(ry+Math.cos(j*5))]);}
          stroke("M"+dots.map(p=>p.join(" ")).join(" L")+"Z","#e6ddc7",3.7);
        }
        stroke("M-136 42 Q-94 46 -52 59 Q17 40 128 53","#8ba2ae",1);
        break;
      }
      case "ayo":{
        shadow(3,65,163);
        shape("M-158 -48 Q-173 -45 -166 -26 L-157 56 Q-155 69 -138 69 L145 52 Q160 49 161 35 L157 -53 Q156 -64 140 -63Z","#ae7849","#573f32",4);
        for(let band=0;band<2;band++)for(let i=0;i<6;i++){
          const x=-127+i*49+band*4,y=-22+band*47-i*2.4;
          oval(x,y,21,15,"#d6a569");oval(x+1,y-2,19,13,"#6d4934");
          for(let k=0;k<(i+band)%4+1;k++)oval(x-7+(k%3)*6,y+(k>2?5:-1),3.2,2.4,k%2?"#aa8d59":"#c1a474",-.4);
        }break;
      }
      case "akara":{
        shadow(0,65,130);
        for(const [x,y,r] of [[-45,-28,38],[31,-32,42],[70,14,39],[-72,24,37],[-5,27,45]]){
          ctx.save();ctx.translate(x,y);const points=[];
          for(let i=0;i<25;i++){const a=i*2*Math.PI/25,rr=r*(.91+.085*Math.sin(i*4+x));points.push([Math.cos(a)*rr,Math.sin(a)*rr*.74]);}
          shape("M"+points.map(p=>p.join(" ")).join(" L")+"Z","#b97639","#87502d",2);
          speckle(-2,-3,r*.85,r*.53,["#deab68","#a16533","#d29652"],46);ctx.restore();
        }break;
      }
      case "basket":{
        shadow(2,68,115);
        shape("M-113 -17 Q0 -47 114 -18 L91 50 Q1 85 -89 50Z","#ae8050","#73553e",3);
        oval(0,-18,116,28,"#d2aa77");oval(0,-18,106,21,"#805f42");
        for(let i=0;i<18;i++){const x=-98+i*11.7;stroke("M"+x+" -5 q"+(-x*.05)+" 25 "+(-x*.15)+" 59","#d0a46f",2);}
        for(let i=0;i<5;i++)stroke("M"+(-107+i*4)+" "+(i*11+1)+" Q0 "+(i*11+33)+" "+(107-i*4)+" "+(i*11+1),"#8f6541",2);
        stroke("M-93 -21 Q-71 -122 1 -112 Q81 -116 97 -22","#795737",10);
        stroke("M-93 -23 Q-71 -120 1 -109 Q81 -114 97 -24","#cfaa7f",4);
        break;
      }
      case "bread":{
        shadow(0,69,139);
        for(const [x,y] of [[-15,20],[1,4],[9,-11]]){
          oval(x,y+6,106,51,"#996d46",-.08);oval(x,y,107,50,"#d6af75",-.08);
          speckle(x,y-4,96,41,["#b28455","#caa06a","#ecd6a4","#bc8c5a"],96);
        }break;
      }
      case "pastel":{
        shadow(8,61,146);
        ctx.rotate(-.10);
        shape("M-130 -49 L107 -56 L144 35 L-102 64Z","#d9a451","#895b35",3);
        shape("M-110 -39 Q-28 -48 90 -43 Q110 -26 124 23 L-91 47Z","#edbd6d","#c38c4b",2);
        speckle(4,0,99,31,["#d49b54","#efce91","#c08d44"],62);
        for(let i=0;i<30;i++){const x=-121+i*7.8;stroke("M"+x+" "+(-46-i*.23)+" l2 6 M"+(x+21)+" "+(60-i*.88)+" l-2 -6","#a6733f",1.6);}
        break;
      }
      case "puppet":{
        shadow(0,95,63);ctx.rotate(-.025+phase*.015);
        shape("M-24 -12 Q-44 -8 -78 28 L-65 42 L-32 24 L-47 87 Q-7 106 43 83 L31 26 L67 44 L79 31 Q56 10 27 -11Z","#885b40","#493c35",4);
        shape("M-19 -13 L-4 1 L-12 21 L-28 0Z M6 0 L23 -13 L29 1 L14 19Z","#c39b73","#735640",1.5);
        oval(-1,-42,32,38,"#d1a276");shape("M-31 -47 Q-37 -79 -8 -85 Q21 -91 34 -62 L28 -57 Q8 -51 -11 -63 L-19 -48Z","#534338");
        stroke("M-15 -45 q4 -4 9 -1 M8 -44 q4 -3 9 0 M1 -41 l-3 11 7 0 M-8 -21 Q1 -16 11 -22","#604535",2.4);
        oval(-75,32,9,10,"#c4966c");oval(73,36,9,9,"#c4966c");break;
      }
      case "sweets":{
        shadow(5,71,105);
        shape("M-86 -49 L-56 -67 L70 -48 L92 -25 L65 73 L-57 65Z","#caa57d","#785d4b",2);
        shape("M-83 -48 L-53 -61 L68 -46 L88 -27 L54 -14 L-51 -25Z","#775b4d");
        for(const [x,y,c] of [[-48,-42,"#8c534f"],[-21,-41,"#d7a35c"],[12,-39,"#825542"],[40,-31,"#d9ab80"]]){
          oval(x,y,13,8,c);stroke("M"+(x-5)+" "+(y-3)+" q4 -2 7 0","#f8d6a1",1.5);}
        shape("M-83 -47 L-49 -27 L52 -15 L88 -28 L66 72 L-58 65Z","#d2b18a","#8a6b55");
        stroke("M-52 -25 L-34 56 L-55 63 M52 -11 L49 58 L63 71","#ac8868");break;
      }
      case "dish":{
        shadow(0,59,124);oval(0,3,126,57,"#887e78");oval(0,-1,126,57,"#e6d8b5");
        oval(0,-1,116,50,"#4d6080");oval(0,-1,108,43,"#e5d7b5");
        for(let i=0;i<12;i++){const a=i*Math.PI/6;oval(Math.cos(a)*92,Math.sin(a)*31,9,3.8,"#627292",a*.5);}
        for(let i=0;i<6;i++){const a=i*Math.PI/3;oval(Math.cos(a)*17,Math.sin(a)*8,12,4.2,"#4e6587",a*.48);}
        oval(0,0,6,3,"#c59b62");break;
      }
    }
    ctx.restore();
  }
  globalThis.PlaceArt=Object.freeze({identify,paint});
})();
