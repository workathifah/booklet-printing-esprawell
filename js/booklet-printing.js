(function(){var d=document,pg=d.getElementById("pg");if(!pg)return;var filter="all";
function upd(){var v=parseInt(pg.value,10),cs=d.querySelectorAll(".bcard[data-min]"),i,n=0,fit;
d.getElementById("pgv").textContent=v>300?"300+":v;
for(i=0;i<cs.length;i++){var c=cs[i];fit=v>=+c.getAttribute("data-min")&&v<=+c.getAttribute("data-max");
c.classList.toggle("nofit",!fit);c.classList.toggle("hide",filter==="flat"&&c.getAttribute("data-flat")!=="1");
if(fit&&!c.classList.contains("hide"))n++}
var t;if(v>300)t="Over 300 pages? Request a quote and we will advise.";
else if(v>64)t="Only perfect bind handles this many pages.";
else if(v<30)t="Perfect bind needs at least 30 pages. Every other binding fits.";
else t="All seven bindings fit. Pick by how you will use the booklet.";
d.getElementById("pgn").textContent=t}
pg.addEventListener("input",upd);
d.addEventListener("click",function(e){var b=e.target.closest?e.target.closest("[data-f]"):null;if(!b)return;
filter=b.getAttribute("data-f");var g=b.parentNode.querySelectorAll(".chip"),i;for(i=0;i<g.length;i++)g[i].classList.toggle("on",g[i]===b);upd()});
upd()})();
