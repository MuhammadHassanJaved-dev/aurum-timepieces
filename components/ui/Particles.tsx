"use client";
import { useEffect, useRef } from "react";

export default function Particles({ count = 80 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number;
    let w = 0, h = 0;
    const COLORS = ["rgba(201,168,76,", "rgba(228,196,106,", "rgba(160,120,32,", "rgba(255,215,100,"];
    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; col: string };
    let ps: P[] = [];

    const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    const mk = (): P => ({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*2+0.3, vx:(Math.random()-.5)*.35, vy:-(Math.random()*.45+.08), a: Math.random()*.5+.1, col: COLORS[Math.floor(Math.random()*COLORS.length)] });
    const init = () => { ps = Array.from({length:count},mk); };
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      for (const p of ps) {
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`${p.col}${p.a})`; ctx.shadowBlur=6; ctx.shadowColor=`${p.col}.8)`; ctx.fill(); ctx.shadowBlur=0;
        p.x+=p.vx; p.y+=p.vy; p.a+=(Math.random()-.5)*.012;
        p.a=Math.max(.05,Math.min(.7,p.a));
        if(p.y<-5){p.y=h+5;p.x=Math.random()*w;} if(p.x<-5)p.x=w+5; if(p.x>w+5)p.x=-5;
      }
      raf=requestAnimationFrame(draw);
    };
    resize(); init(); draw();
    const onR = () => { resize(); init(); };
    window.addEventListener("resize",onR);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize",onR); };
  },[count]);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex:1}}/>;
}
