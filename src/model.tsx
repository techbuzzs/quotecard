import {metric} from "./types";
import type {Model} from "./types";
import {area,canvas,png,select,text,wrap} from "./common";
import {trackEvent} from "./lib/track";
const palettes:Record<string,[string,string,string,string]>={"Classic Cream Serif":["#f6eedc","#281f1a","#8f4332","Georgia"],"Obsidian Minimal":["#14151b","#ececf2","#b1bbff","system-ui"],"Neo-Brutalist Pop":["#f8e266","#20172e","#a33458","system-ui"],"Kindle Highlight Paper":["#eeebde","#222e27","#58765d","Georgia"]};
const sizes:Record<string,[number,number]>={"1:1 Square":[1080,1080],"4:5 Portrait":[1080,1350],"16:9 Wide":[1280,720]};
export const model:Model={
 initial:{quote:"A small thing done carefully can change the shape of a day.",author:"My notes",source:"Reading journal",accent:"done carefully",layout:"Classic Cream Serif",ratio:"1:1 Square"},
 fields:[area("quote","Passage",360),text("author","Author",90),text("source","Book or podcast",100),text("accent","Accent phrase",80),select("layout","Typography",Object.keys(palettes)),select("ratio","Image ratio",Object.keys(sizes))],
 async run(v){
  if(!v.quote.trim())throw Error("Enter a passage for the card.");
  const [width,height]=sizes[v.ratio],[bg,ink,accent,font]=palettes[v.layout],{node,ctx}=canvas(width*2,height*2);
  ctx.scale(2,2);ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
  ctx.fillStyle=accent;ctx.fillRect(70,75,110,9);ctx.font="110px "+font;ctx.fillText("“",64,188);
  ctx.fillStyle=ink;const size=v.quote.length>230?37:v.quote.length>130?48:65;
  ctx.font="bold "+size+"px "+font;
  wrap(ctx,v.quote,72,height*.28,width-144,size*1.22,Math.floor((height*.42)/(size*1.22))+1);
  ctx.fillStyle=accent;ctx.font="bold 28px system-ui";if(v.accent)ctx.fillText(v.accent,72,height-135,width-144);
  ctx.fillStyle=ink;ctx.font="25px system-ui";ctx.fillText([v.author,v.source].filter(Boolean).join(" · "),72,height-77,width-144);
  const blob=await png(node),copy=async()=>{
   if(!window.ClipboardItem||!navigator.clipboard?.write)return;
   try{await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]);trackEvent("share");trackEvent("activate");}catch{/* download remains available */}
  };
  return{metrics:[metric("Export dimensions",width*2+" × "+height*2),metric("Passage characters",v.quote.length)],view:<><img className="bench-image" src={node.toDataURL()} alt="Quote card preview"/>{window.ClipboardItem&&<button type="button" className="button-outline" onClick={()=>void copy()}>Copy PNG image</button>}</>,
   text:v.quote+"\n— "+[v.author,v.source].filter(Boolean).join(", "),downloads:[{name:"quote-card.png",label:"Download PNG",blob}],caption:"Save each highlight as a named workspace to find it again."};
 }
};
