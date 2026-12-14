import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const { sin, cos, PI, hypot } = Math;

// Project a trefoil and its tangent to orient each circular cross-section.
function sculpture(ctx, time, tilt) {
  const angle = .36 * sin(time * .53) + tilt * .42;
  const roll = time * .16 - .2;
  function point(t) {
    const r = 2 + .85 * cos(3*t);
    const x = r * sin(2*t + roll);
    const y = -r * cos(2*t + roll);
    const z = 1.15 * sin(3*t);
    const depth = z*cos(angle) + x*sin(angle);
    const scale = 930 / (11 - depth);
    return [400 + scale*(x*cos(angle) - z*sin(angle)), 400 + scale*y, depth, scale];
  }
  const ribs = [];
  for (let i = 0; i < 180; i++) {
    const t = i*PI/90;
    const [x,y,z,s] = point(t);
    const [a,b,c] = point(t + .001);
    const dz = (c-z)*s;
    const radius = s*(.71 + .045*sin(6*t + time));
    const minor = radius*Math.abs(dz)/hypot(a-x,b-y,dz) + 12;
    ribs.push({x,y,z,radius,minor,rotation:Math.atan2(b-y,a-x)});
  }
  ctx.clearRect(0,0,800,800);
  for (const {x,y,z,radius,minor,rotation} of ribs.sort((a,b)=>a.z-b.z)) {
    const r = radius;
    const paint = ctx.createLinearGradient(x-r*.65,y-r*.7,x+r*.65,y+r*.7);
    paint.addColorStop(0,"#1429aa");
    paint.addColorStop(.18,"#467cff");
    paint.addColorStop(.29,"#b9f4ff");
    paint.addColorStop(.41,"#428fff");
    paint.addColorStop(.62,"#2045ee");
    paint.addColorStop(.9,"#071569");
    paint.addColorStop(1,"#54c8ff");
    ctx.beginPath();
    ctx.ellipse(x,y,minor,r,rotation,0,2*PI);
    ctx.fillStyle = paint;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = z > 0 ? "#a7dfff99" : "#06165877";
    ctx.stroke();
  }
}

function waves(ctx,time) {
  ctx.clearRect(0,0,1200,240);
  for(let row=0;row<24;row++) {
    const depth = row/24;
    ctx.strokeStyle = "hsla(" + (210-40*depth) + ",90%,73%," + (.22+.65*depth) + ")";
    ctx.beginPath();
    for(let x=0;x<=1200;x+=6) {
      const y = 72 + depth*100 + 37*sin(x*.008+time+depth*3) + 24*cos(x*.013-time*.7+depth);
      ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
}

export default function Artwork({ footer = false }) {
  const canvas = useRef(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const clock = useRef(0);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let frame, last = 0, target = 0, tilt = 0;
    function draw(now) {
      if (!last || now-last >= 32) {
        if (last) clock.current += Math.min(now-last, 70)/1000;
        last = now;
        tilt += (target-tilt)*.1;
        if (footer) waves(ctx,clock.current);
        else sculpture(ctx,clock.current,tilt);
      }
      if (!paused) frame = requestAnimationFrame(draw);
    }
    function move(e) { target = e.offsetX/el.clientWidth*2-1; }
    function reset() { target = 0; }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) draw(performance.now());
    });
    observer.observe(el);
    el.addEventListener("pointermove",move);
    el.addEventListener("pointerleave",reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove",move);
      el.removeEventListener("pointerleave",reset);
    };
  }, [footer,paused]);
  return <div className={footer ? "wave-art" : "knot-art"}>
    <canvas ref={canvas} width={footer ? 1200 : 800} height={footer ? 240 : 800} aria-hidden="true" />
    <button type="button" className="motion-switch" onClick={()=>setPaused(!paused)}
      aria-label={(paused ? "Play " : "Pause ") + (footer ? "footer waves" : "3D artwork")}>
      {paused ? <Play size={16}/> : <Pause size={16}/>}
    </button>
  </div>;
}
