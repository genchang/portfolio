export type Size = { width: number; height: number };

// What the server draws before the window is measured.
export const FIRST_SIZE: Size = { width: 1280, height: 800 };

export const px = (n: number) => `${n}px`;

// Under 1000px the diagrams stack above their text; under 600px type is phone-sized.
export function layoutView({ width, height }: Size) {
  const stacked = width < 1000;
  const phone = width < 600;
  const scale = Math.min(1, width / 1280);

  // The clickable diagram, 600px wide at full size
  const margin = phone ? 12 : 32;
  const inset = phone ? 16 : 32;
  const room = width - 2 * margin - 2 * inset;
  const exploreScale = Math.min(1, room / 600);

  // The story's diagram, 760 by 680 at full size, with a key under it on phones
  const foot = phone ? 44 : 20;
  const stageScale = Math.min(1, width / 760, Math.max(0.36, (height * 0.56 - foot) / 680));
  // On wide screens the whole story fits one screen.
  const fit = Math.min(scale, Math.max(0.7, height / 800));

  return {
    className: `harness ${stacked ? (phone ? "ph sm" : "ph") : "wide"}`,
    style: {
      "--m": px(margin),
      "--q": px(inset),
      "--p": px(phone ? 20 : 32),
      "--pad": stacked ? px(phone ? 20 : 32) : px(64 * scale),
      "--g1": px(phone ? 36 : 72),
      "--g2": px(phone ? 48 : 80),
      "--vs": exploreScale,
      "--vl": px((room - 600 * exploreScale) / 2),
      "--ss": stageScale,
      "--sh": px(Math.round(680 * stageScale + foot)),
    },
    vnH: px(868 * scale),
    vnK: scale < 1 ? `scale(${scale})` : "none",
    pgH: px(800 * fit),
    stH: px(800 * fit),
    stT: "0px",
    stK: fit < 1 ? `scale(${fit})` : "none",
  };
}

// Runs before the first paint, so phones and tablets don't flash the wide
// layout while the page loads. Keep the numbers in step with layoutView.
export const PRESET = `(function(){
var e=document.getElementById("harness"),w=document.documentElement.clientWidth,t=w<1000,p=w<600,s=Math.min(1,w/1280);
if(!e)return;
var m=p?12:32,q=p?16:32,r=w-2*m-2*q,v=Math.min(1,r/600);
e.className="harness "+(t?(p?"ph sm":"ph"):"wide");
var x={m:m+"px",q:q+"px",p:(p?20:32)+"px",pad:(t?(p?20:32):64*s)+"px",g1:(p?36:72)+"px",g2:(p?48:80)+"px",vs:v,vl:(r-600*v)/2+"px"};
for(var k in x)e.style.setProperty("--"+k,x[k]);
})()`;
