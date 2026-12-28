
/* cross-device performance: low-power + hidden-tab animation pause */
(function(){
"use strict";
try{
  var conn=navigator.connection||{};
  var low=!!conn.saveData||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||(navigator.deviceMemory&&navigator.deviceMemory<=2);
  if(low)document.body.classList.add("low-power");
}catch(e){}
document.addEventListener("visibilitychange",function(){
  document.body.classList.toggle("doc-hidden",document.hidden);
});
})();
