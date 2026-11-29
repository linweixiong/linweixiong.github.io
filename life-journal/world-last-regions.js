/* Additional motion directions for the Kasukabe and Punjab chapters. */
(() => {
  const poses = {a: ["aStart", "aMid", "a"], b: ["bStart", "bMid", "b"]};
  Object.assign(globalThis.WorldPoses, {JPN: poses, "IND-PB": poses});
  Object.assign(globalThis.WorldCast, {
    JPN: {female: {folder: "JPN-F", phases: ["bEcho"], actions: []}},
    "IND-PB": {female: {folder: "IND-PB-F", phases: ["intro","choice"], actions: []}}
  });
  globalThis.WorldDirection.JPN = {
    intro: [[69,45,8,15,2,-2,"lift"]],
    choice: [[64,69,12,12,-2,2,"settle"]],
    a: [[42,29,11,12,-2,-3,"lift"],[76,66,8,11,1,2,"twice"]],
    b: [[76,15,8,5,2,-1,"twice"]],
    aEcho: [[77,69,9,9,0,-2,"lift"]],
    bEcho: [],
    aLater: [[67,57,13,14,-3,1,"lift"]],
    bLater: [[84,51,9,17,-2,2,"settle"]],
    camera: {aEcho:[74,67,1.055],bEcho:[63,46,1.055]}
  };
  globalThis.WorldDirection["JPN-F"] = {bEcho: [], camera: {bEcho: [65,49,1.055]}};
  globalThis.WorldDirection["IND-PB"] = {
    intro: [[49,69,10,13,1,-2,"lift"]],
    choice: [[62,64,10,12,1,2,"twice"]],
    a: [[59,20,5,7,-1,-2,"lift"],[73,65,12,13,-2,-1,"settle"]],
    b: [[60,42,10,13,-2,2,"lift"]],
    aEcho: [[68,30,8,11,-1,-2,"lift"]],
    bEcho: [[56,48,8,8,-2,2,"lift"]],
    aLater: [[62,70,15,13,-1,-3,"lift"]],
    bLater: [[77,60,7,13,1,-2,"lift"],[91,64,7,12,-1,-2,"lift"]],
    camera: {intro:[47,66,1.045],bEcho:[48,50,1.035],aLater:[53,67,1.04]}
  };
  globalThis.WorldDirection["IND-PB-F"] = {
    intro: [[27,67,11,11,1,-2,"lift"]],
    choice: globalThis.WorldDirection["IND-PB"].choice
  };
})();
