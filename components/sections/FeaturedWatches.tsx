"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import WatchCard from "@/components/ui/WatchCard";
import Reveal from "@/components/ui/Reveal";
import { WATCHES } from "@/lib/data";

const CATS = ["All","Classic","Modern","Skeleton","Chronograph","Limited Edition"];
const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};

export default function FeaturedWatches() {
  const [filter, setFilter] = useState("All");
  const shown = filter==="All" ? WATCHES : WATCHES.filter(w=>w.collection===filter);

  return (
    <section id="featured" className="relative py-20 sm:py-28 overflow-hidden" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Our Collection</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>
              Featured <span style={G}>Timepieces</span>
            </h2>
            <p className="text-lg sm:text-xl italic max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.32)"}}>
              Each piece tells a story centuries in the making
            </p>
          </Reveal>
        </div>

        <Reveal delay={.15}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {CATS.map(cat=>(
              <button key={cat} onClick={()=>setFilter(cat)}
                className="px-4 sm:px-5 py-2 text-[10px] sm:text-xs tracking-[0.25em] uppercase transition-all duration-300"
                style={filter===cat
                  ?{background:"#c9a84c",color:"#050505",fontWeight:700}
                  :{border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.4)"}}>
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((w,i)=><WatchCard key={w.id} watch={w} index={i}/>)}
          </AnimatePresence>
        </div>

        <Reveal delay={.3}>
          <div className="text-center mt-12 sm:mt-16">
            <Link href="/collections">
              <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                className="inline-flex items-center gap-3 px-10 py-4 text-xs tracking-[0.3em] uppercase cursor-pointer transition-all duration-300"
                style={{border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}
                onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="#c9a84c";(e.currentTarget as HTMLElement).style.color="#050505";}}
                onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";(e.currentTarget as HTMLElement).style.color="#c9a84c";}}>
                View Full Collection
              </motion.div>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
