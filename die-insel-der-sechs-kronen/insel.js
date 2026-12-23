"use strict";
const soundLink=document.querySelector("#hoeren");
const sample=new Audio();
sample.preload="none";
soundLink.setAttribute("role","button");
soundLink.addEventListener("keydown",event=>{
 if(event.key===" "){event.preventDefault();soundLink.click();}
});
sample.src=soundLink.href;
const reset=()=>{soundLink.querySelector("span").textContent="Fips hören"};
soundLink.addEventListener("click",event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(!sample.paused){sample.pause();sample.currentTime=0;reset();return;}
 soundLink.querySelector("span").textContent="Stopp";
 sample.play().catch(error=>{
  if(error.name==="AbortError")return;
  reset();
  soundLink.removeAttribute("role");
  soundLink.replaceWith(soundLink.cloneNode(true));
 });
});
sample.addEventListener("ended",reset);
const figures=Array.from(document.querySelectorAll(".gallery figure"));
const picks=document.querySelector(".picks");
const controls=figures.map((figure,index)=>{
 const b=document.createElement("button");
 b.type="button";b.textContent=figure.dataset.name;b.setAttribute("aria-controls",figure.id);
 b.addEventListener("click",()=>select(index));picks.append(b);return b;
});
function select(index){
 controls.forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===index));figures[i].hidden=i!==index;});
}
select(0);
document.querySelector(".gallery").setAttribute("aria-live","polite");
picks.hidden=false;
