"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import Particles from "@/components/ui/Particles";
import { FiArrowRight, FiPlay } from "react-icons/fi";

const HeroWatch = dynamic(()=>import("@/components/3d/HeroWatch"),{ssr:false,loading:()=>(
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-16 h-16 rounded-full border-2 border-t-[#c9a84c] border-[rgba(201,168,76,0.15)] animate-spin"/>
  </div>
)});

const WORDS = ["PERFECTION","ELEGANCE","PRECISION","MASTERY"];
const G = {background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const item = { hidden:{opacity:0,y:30}, visible:{opacity:1,y:0,transition:{duration:.9,ease:[0.23,1,0.32,1] as [number,number,number,number]}} };

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [mx,setMx]=useState(0);
  const [my,setMy]=useState(0);
  const [wi,setWi]=useState(0);

  useEffect(()=>{ const id=setInterval(()=>setWi(i=>(i+1)%WORDS.length),2600); return()=>clearInterval(id); },[]);

  const onMove=(e:React.MouseEvent)=>{
    const r=ref.current?.getBoundingClientRect();
    if(!r)return;
    setMx(((e.clientX-r.left)/r.width-.5)*2);
    setMy(((e.clientY-r.top)/r.height-.5)*2);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative min-h-screen flex items-center overflow-hidden" style={{background:"#050505"}}>
      <Particles count={100}/>
      <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 70% 60% at 50% 50%,rgba(201,168,76,.07) 0%,transparent 70%)",zIndex:2}}/>
      <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at center,transparent 40%,rgba(5,5,5,.92) 100%)",zIndex:2}}/>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{zIndex:10}}>
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-screen py-28">

          {/* Text */}
          <motion.div variants={{hidden:{},visible:{transition:{staggerChildren:.15,delayChildren:2.1}}}} initial="hidden" animate="visible"
            className="flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left">
            <motion.div variants={item} className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
              <div className="w-8 h-px bg-[#c9a84c]"/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Est. 1847 · Geneva</span>
              <div className="w-8 h-px bg-[#c9a84c]"/>
            </motion.div>

            <motion.div variants={item}>
              <h1 className="leading-none tracking-tight mb-3 font-bold" style={{fontFamily:"var(--font-playfair)",fontSize:"clamp(3rem,8vw,6rem)"}}>
                <span className="text-white block">TIME</span>
                <span className="text-white block">REDE</span>
                <span className="block" style={G}>FINED</span>
              </h1>
            </motion.div>

            <motion.div variants={item} className="h-9 overflow-hidden mb-5">
              <motion.div key={wi} initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.45,ease:[0.23,1,0.32,1]}}
                className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-6 h-px" style={{background:"rgba(201,168,76,.5)"}}/>
                <span className="text-xs sm:text-sm tracking-[0.65em] uppercase" style={{color:"rgba(201,168,76,.65)"}}>{WORDS[wi]}</span>
              </motion.div>
            </motion.div>

            <motion.p variants={item} className="text-lg sm:text-xl italic leading-relaxed mb-8 max-w-md mx-auto lg:mx-0" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.4)"}}>
              Crafted for those who appreciate<br className="hidden sm:block"/>the sublime in every second.
            </motion.p>

            <motion.div variants={item} className="mb-8 flex justify-center lg:justify-start">
              <div className="w-16 h-px" style={{background:"linear-gradient(90deg,transparent,#c9a84c,transparent)"}}/>
            </motion.div>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/collections">
                <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-bold tracking-[0.28em] uppercase text-black cursor-pointer"
                  style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                  Explore Collection <FiArrowRight size={13}/>
                </motion.div>
              </Link>
              <Link href="/about">
                <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] tracking-[0.28em] uppercase cursor-pointer transition-all duration-300"
                  style={{border:"1px solid rgba(201,168,76,.3)",color:"rgba(255,255,255,.6)"}}>
                  <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                    <FiPlay size={8} className="ml-0.5"/>
                  </div>
                  Our Story
                </motion.div>
              </Link>
            </motion.div>

            <motion.div variants={item} className="mt-14 grid grid-cols-3 gap-4 pt-8 max-w-sm mx-auto lg:mx-0" style={{borderTop:"1px solid rgba(255,255,255,.06)"}}>
              {[{v:"40K+",l:"Timepieces"},{v:"120+",l:"Countries"},{v:"98%",l:"Satisfaction"}].map(s=>(
                <div key={s.l} className="text-center lg:text-left">
                  <div className="text-xl font-bold" style={{fontFamily:"var(--font-playfair)",...G}}>{s.v}</div>
                  <div className="text-[10px] tracking-widest uppercase mt-0.5" style={{color:"rgba(255,255,255,.28)"}}>{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Watch */}
          <motion.div initial={{opacity:0,scale:.82}} animate={{opacity:1,scale:1}} transition={{duration:1.3,delay:2.2,ease:[0.23,1,0.32,1]}}
            className="relative order-1 lg:order-2 h-[50vh] sm:h-[60vh] lg:h-screen">
            <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 60% 50% at 50% 50%,rgba(201,168,76,.11) 0%,transparent 70%)",zIndex:1}}/>
            <HeroWatch mx={mx} my={my} className="w-full h-full"/>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{zIndex:0}}>
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full animate-spin-slow" style={{border:"1px solid rgba(201,168,76,.06)"}}/>
              <div className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full animate-spin-slow-rev" style={{border:"1px solid rgba(201,168,76,.10)"}}/>
            </div>
            <motion.div initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{delay:3.0,duration:.8}}
              className="absolute top-1/4 right-2 sm:right-4 p-3 sm:p-4 max-w-[130px] glass">
              <div className="text-[10px] tracking-widest uppercase mb-1" style={{color:"#c9a84c"}}>Swiss Made</div>
              <div className="text-[9px] leading-relaxed" style={{color:"rgba(255,255,255,.45)"}}>COSC Chronometer Certified</div>
            </motion.div>
            <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{delay:3.2,duration:.8}}
              className="absolute bottom-1/4 left-2 sm:left-4 p-3 sm:p-4 max-w-[130px] glass">
              <div className="text-[10px] tracking-widest uppercase mb-1" style={{color:"#c9a84c"}}>Limited</div>
              <div className="text-[9px] leading-relaxed" style={{color:"rgba(255,255,255,.45)"}}>Only 99 pieces worldwide</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:3.8}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{zIndex:10}}>
        <span className="text-[9px] tracking-[0.55em] uppercase" style={{color:"rgba(255,255,255,.2)"}}>Scroll</span>
        <div className="w-px h-12 overflow-hidden relative" style={{background:"linear-gradient(to bottom,rgba(201,168,76,.4),transparent)"}}>
          <motion.div className="absolute top-0 left-0 w-full" style={{background:"#c9a84c",height:"35%"}}
            animate={{y:["0%","290%"]}} transition={{duration:1.6,repeat:Infinity,ease:"easeInOut"}}/>
        </div>
      </motion.div>
    </section>
  );
}
