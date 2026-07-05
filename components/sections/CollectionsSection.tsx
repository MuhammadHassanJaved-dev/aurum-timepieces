"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";
import { COLLECTIONS } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};

export default function CollectionsSection() {
  const [active,setActive]=useState(0);

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Curated Worlds</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>
              Our <span style={G}>Collections</span>
            </h2>
            <p className="text-lg sm:text-xl italic max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.32)"}}>
              Five distinct universes, one uncompromising philosophy
            </p>
          </Reveal>
        </div>

        {/* Desktop tab layout */}
        <div className="hidden lg:block">
          <div className="flex gap-0 mb-8" style={{borderBottom:"1px solid rgba(255,255,255,.06)"}}>
            {COLLECTIONS.map((col,i)=>(
              <button key={col.name} onClick={()=>setActive(i)}
                className="relative px-6 py-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-300"
                style={{color:active===i?"#c9a84c":"rgba(255,255,255,.3)"}}>
                {col.name}
                {active===i&&<motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-px" style={{background:"#c9a84c"}}/>}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-4 mb-6">
            {/* Big featured card */}
            <motion.div key={active} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:.5}}
              className="col-span-3 relative h-96 overflow-hidden group glass">
              <SmartImage src={COLLECTIONS[active].image} alt={COLLECTIONS[active].name} fill className="object-cover transition-transform duration-700 group-hover:scale-105"/>
              <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.9),rgba(5,5,5,.2),transparent)"}}/>
              <div className="absolute bottom-8 left-8">
                <div className="text-xs tracking-[0.5em] uppercase mb-2" style={{color:"rgba(201,168,76,.7)"}}>{COLLECTIONS[active].count} Pieces</div>
                <h3 className="text-4xl font-bold text-white mb-2" style={{fontFamily:"var(--font-playfair)"}}>{COLLECTIONS[active].name}</h3>
                <p className="text-sm max-w-sm mb-4" style={{color:"rgba(255,255,255,.45)"}}>{COLLECTIONS[active].desc}</p>
                <Link href={`/collections?cat=${COLLECTIONS[active].slug}`}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase transition-all duration-300 hover:gap-4" style={{color:"#c9a84c"}}>
                  Explore <FiArrowRight size={13}/>
                </Link>
              </div>
            </motion.div>

            {/* Side mini cards */}
            <div className="col-span-2 grid grid-rows-2 gap-4">
              {COLLECTIONS.filter((_,i)=>i!==active).slice(0,2).map((col,i)=>(
                <motion.div key={col.name} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{duration:.5,delay:i*.1}}
                  onClick={()=>setActive(COLLECTIONS.indexOf(col))}
                  className="relative h-44 overflow-hidden glass cursor-pointer group">
                  <SmartImage src={col.image} alt={col.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105"/>
                  <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.88),rgba(5,5,5,.2),transparent)"}}/>
                  <div className="absolute bottom-4 left-4">
                    <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.6)"}}>{col.count} pieces</div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#c9a84c] transition-colors" style={{fontFamily:"var(--font-playfair)"}}>{col.name}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile grid */}
        <div className="grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-5">
          {COLLECTIONS.map((col,i)=>(
            <Reveal key={col.name} delay={i*.08}>
              <Link href={`/collections?cat=${col.slug}`} className="relative block h-56 overflow-hidden glass group">
                <SmartImage src={col.image} alt={col.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:640px) 100vw,50vw"/>
                <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.85),transparent)"}}/>
                <div className="absolute bottom-5 left-5">
                  <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.6)"}}>{col.count} pieces</div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#c9a84c] transition-colors" style={{fontFamily:"var(--font-playfair)"}}>{col.name}</h3>
                  <p className="text-xs mt-1 max-w-[200px]" style={{color:"rgba(255,255,255,.35)"}}>{col.desc}</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 flex items-center justify-center" style={{border:"1px solid rgba(201,168,76,.4)"}}>
                    <FiArrowRight size={13} style={{color:"#c9a84c"}}/>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={.3}>
          <div className="text-center mt-12">
            <Link href="/collections">
              <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                className="inline-flex items-center gap-3 px-10 py-4 text-xs tracking-[0.3em] uppercase cursor-pointer transition-all duration-300"
                style={{border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}
                onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="#c9a84c";(e.currentTarget as HTMLElement).style.color="#050505";}}
                onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";(e.currentTarget as HTMLElement).style.color="#c9a84c";}}>
                Browse All Collections
              </motion.div>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
