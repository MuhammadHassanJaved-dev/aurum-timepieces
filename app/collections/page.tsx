"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WatchCard from "@/components/ui/WatchCard";
import SmartImage from "@/components/ui/SmartImage";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { WATCHES, COLLECTIONS } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};

export default function CollectionsPage() {
  const [filter, setFilter] = useState("All");
  const cats = ["All", ...COLLECTIONS.map(c=>c.name)];
  const shown = filter==="All" ? WATCHES : WATCHES.filter(w=>w.collection===filter);

  return (
    <div className="pt-24 pb-20" style={{background:"#050505",minHeight:"100vh"}}>
      {/* Header */}
      <div className="relative py-16 sm:py-24 overflow-hidden" style={{background:"#0a0a0a",borderBottom:"1px solid rgba(201,168,76,.1)"}}>
        <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 60% 60% at 50% 50%,rgba(201,168,76,.07) 0%,transparent 70%)"}}/>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative" style={{zIndex:10}}>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Our Universe</span>
            <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>
            All <span style={G}>Collections</span>
          </h1>
          <p className="text-lg sm:text-xl italic max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.4)"}}>
            Discover every timepiece in the AURUM universe
          </p>
        </div>
      </div>

      {/* Collection hero cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-14">
          {COLLECTIONS.map((col,i)=>(
            <motion.button key={col.name} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*.08}}
              onClick={()=>setFilter(col.name)}
              className="relative h-40 overflow-hidden group"
              style={{border:filter===col.name?"1px solid #c9a84c":"1px solid rgba(201,168,76,.12)"}}>
              <SmartImage src={col.image} alt={col.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110"/>
              <div className="absolute inset-0 transition-all duration-300" style={{background:filter===col.name?"rgba(5,5,5,.5)":"rgba(5,5,5,.65)"}}/>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.7)"}}>{col.count} pieces</div>
                <div className="text-sm font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>{col.name}</div>
              </div>
              {filter===col.name&&<div className="absolute bottom-0 left-0 right-0 h-0.5" style={{background:"#c9a84c"}}/>}
            </motion.button>
          ))}
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {cats.map(cat=>(
            <button key={cat} onClick={()=>setFilter(cat)}
              className="px-4 py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-300"
              style={filter===cat?{background:"#c9a84c",color:"#050505",fontWeight:700}:{border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.4)"}}>
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm" style={{color:"rgba(255,255,255,.4)"}}>
            Showing <span style={{color:"#c9a84c"}}>{shown.length}</span> timepieces
            {filter!=="All" && <> in <span style={{color:"#c9a84c"}}>{filter}</span></>}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {shown.map((w,i)=><WatchCard key={w.id} watch={w} index={i}/>)}
          </AnimatePresence>
        </div>

        {shown.length===0&&(
          <div className="text-center py-20">
            <p className="text-xl" style={{color:"rgba(255,255,255,.3)"}}>No timepieces found</p>
          </div>
        )}
      </div>
    </div>
  );
}
