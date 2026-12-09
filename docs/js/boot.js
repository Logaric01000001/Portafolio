/* Decide el nivel de efectos antes del primer pintado: off | lite | full */
(function(){var d=document.documentElement,n=navigator,c=n.connection,k=n.hardwareConcurrency||8,
off=matchMedia("(prefers-reduced-motion:reduce)").matches||(c&&c.saveData)||!("IntersectionObserver"in window)||k<=2,
full=!off&&matchMedia("(pointer:fine) and (min-width:64rem)").matches&&k>4&&(!n.deviceMemory||n.deviceMemory>=4);
d.dataset.fx=off?"off":full?"full":"lite"})();
