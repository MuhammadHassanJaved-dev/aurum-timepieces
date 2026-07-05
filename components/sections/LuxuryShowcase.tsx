"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import Particles from "@/components/ui/Particles";
import Reveal from "@/components/ui/Reveal";

const ShowcaseWatch = dynamic(()=>import("@/components/3d/ShowcaseWatch"),{ssr:false,loading:()=>(
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-16 h-16 rounded-full border-2 border-t-[#c9a84c] border-[rgba(201,168,76,0.15)] animate-spin"/>
  </div>
)});

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};

export default function LuxuryShowcase() {
  const ref = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({target:ref,offset:["start end","end start"]});
  const yText  = useTransform(scrollYProgress,[0,1],[60,-60]);
  const opacity= useTransform(scrollYProgress,[0,.2,.8,1],[0,1,1,0]);
  const scale  = useTransform(scrollYProgress,[0,.5,1],[.95,1,.95]);

  return (
    <section id="showcase" ref={ref} className="relative overflow-hidden min-h-screen flex items-center" style={{background:"#0a0a0a"}}>
      <Particles count={55}/>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" style={{zIndex:1}}>
        <span className="font-black text-white/[0.015] whitespace-nowrap tracking-widest" style={{fontFamily:"var(--font-playfair)",fontSize:"clamp(80px,15vw,200px)"}}>AURUM</span>
      </div>
      <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.2),transparent)"}}/>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 sm:py-28" style={{zIndex:10}}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── DIFFERENT 3D Watch (Skeleton) ── */}
          <motion.div style={{scale}} className="relative h-[50vh] sm:h-[60vh] lg:h-[85vh] order-1">
            <ShowcaseWatch className="w-full h-full"/>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full" style={{border:"1px solid rgba(201,168,76,.05)"}}
                animate={{rotate:360}} transition={{duration:40,repeat:Infinity,ease:"linear"}}/>
              <motion.div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full" style={{border:"1px solid rgba(201,168,76,.09)"}}
                animate={{rotate:-360}} transition={{duration:25,repeat:Infinity,ease:"linear"}}/>
            </div>
            {/* Label */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <div className="text-[9px] tracking-[0.5em] uppercase mb-1" style={{color:"rgba(201,168,76,.5)"}}>Midnight Skeleton Tourbillon</div>
              <div className="text-xs" style={{color:"rgba(255,255,255,.25)"}}>Edition of 50 Worldwide</div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div style={{y:yText,opacity}} className="order-2">
            <Reveal direction="right">
              <div className="flex items-center gap-4 mb-5">
                <div className="h-px w-12 bg-[#c9a84c]"/>
                <span className="text-[10px] tracking-[0.5em] uppercase" style={{color:"#c9a84c"}}>The Pinnacle</span>
              </div>
            </Reveal>
            <Reveal delay={.1} direction="right">
              <h2 className="font-bold leading-none mb-6" style={{fontFamily:"var(--font-playfair)",fontSize:"clamp(2.5rem,5vw,5rem)"}}>
                <span className="text-white block">Where Art</span>
                <span className="block" style={G}>Meets</span>
                <span className="text-white block">Precision</span>
              </h2>
            </Reveal>
            <Reveal delay={.2} direction="right">
              <p className="text-lg sm:text-xl italic leading-relaxed mb-4 max-w-lg" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.4)"}}>
                "In our atelier, time is not merely measured — it is sculpted, felt, and worn as a second skin. Each gear, each jewel, each hand emerges from a tradition spanning three centuries."
              </p>
            </Reveal>
            <Reveal delay={.25} direction="right">
              <p className="text-sm mb-8" style={{color:"rgba(201,168,76,.5)"}}>— Édouard Marchand, Master Watchmaker</p>
            </Reveal>
            <Reveal delay={.3} direction="right">
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[{t:"Handcrafted",s:"Every component by masters"},{t:"300+ Hours",s:"Per grand complication"},{t:"400 Parts",s:"In each movement"},{t:"100 Years",s:"Warranty on movement"}].map(x=>(
                  <div key={x.t} className="p-4 sm:p-5 glass">
                    <div className="font-bold mb-1" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{x.t}</div>
                    <div className="text-xs leading-relaxed" style={{color:"rgba(255,255,255,.3)"}}>{x.s}</div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={.4} direction="right">
              <Link href="/collections/midnight-skeleton">
                <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                  className="inline-flex px-8 sm:px-10 py-4 text-xs font-bold tracking-[0.3em] uppercase text-black cursor-pointer"
                  style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                  View Skeleton Collection
                </motion.div>
              </Link>
            </Reveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
