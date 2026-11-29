/* Only visible appearances of the player need a second cast. First-person
   shots and shots of a named friend keep their original performer. */
(() => {
  const eight=["intro","choice","a","b","aEcho","bEcho","aLater","bLater"];
  const both=["a","b"];
  function female(folder,phases,actions){return {female:{folder,phases,actions}};}
  globalThis.WorldCast={
    NGA:female("NGA-F",["intro","choice","b","bEcho","aLater"],["b"]),
    PAK:female("PAK-F",eight,both),
    BRA:female("BRA-F",["intro","choice","a","b","aEcho"],both),
    IDN:female("IDN-F",eight,both),
    "IND-TN":female("IND-TN-F",["intro","choice","b","bEcho","aLater","bLater"],["b"]),
    MEX:female("MEX-F",["intro","choice","a","b","aLater","bLater"],both),
    DEU:female("DEU-F",eight,both)
  };
})();
