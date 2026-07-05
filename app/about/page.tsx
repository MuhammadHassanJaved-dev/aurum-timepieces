"use client";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";
import { ABOUT_GALLERY, TIMELINE, STATS } from "@/lib/data";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};

export default function AboutPage() {
  const {ref,inView}=useInView({triggerOnce:true,threshold:.3});

  return (
    <div className="pt-24 pb-20" style={{background:"#050505",minHeight:"100vh"}}>
      {/* Hero */}
      <div className="relative py-20 sm:py-32 overflow-hidden" style={{background:"#0a0a0a"}}>
        <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 60% 60% at 50% 50%,rgba(201,168,76,.07) 0%,transparent 70%)"}}/>
        <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.3),transparent)"}}/>
        <div className="absolute bottom-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.2),transparent)"}}/>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative" style={{zIndex:10}}>
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Our Heritage</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>
              The <span style={G}>AURUM</span> Story
            </h1>
            <p className="text-lg sm:text-xl italic leading-relaxed max-w-2xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.5)"}}>
              Since 1847, we have been custodians of time — transforming metal and glass into instruments of eternal beauty, one masterpiece at a time.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Stats */}
      <div className="py-16 sm:py-20" style={{background:"#0a0a0a",borderBottom:"1px solid rgba(201,168,76,.1)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s,i)=>(
              <Reveal key={s.label} delay={i*.1}>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold mb-2" style={{fontFamily:"var(--font-playfair)",...G}}>
                    {inView?<CountUp end={s.value} duration={2.5} separator=","/>:"0"}{s.suffix}
                  </div>
                  <div className="text-xs tracking-[0.35em] uppercase" style={{color:"rgba(255,255,255,.3)"}}>{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          <Reveal direction="left">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
                <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Our Philosophy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>
                Not Watches.<br/><span style={G}>Compositions of Time.</span>
              </h2>
              <p className="text-lg italic leading-relaxed mb-6" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.6)"}}>
                "We do not make watches. We compose time. We give it weight, beauty, and soul — and place it on your wrist as a reminder that every second is precious."
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{color:"rgba(255,255,255,.4)"}}>
                Founded in 1847 by Édouard Marchand on Geneva's Rue du Rhône, AURUM began as a small atelier producing bespoke pocket watches for the European nobility. Three generations later, the Marchand family continues to oversee every facet of production — from the raw alloys to the final polish.
              </p>
              <p className="text-sm sm:text-base leading-relaxed mb-8" style={{color:"rgba(255,255,255,.4)"}}>
                Our forty-three master craftspeople represent a combined eight centuries of horological knowledge. Each watches over their domain with total devotion: the engravers, the gem-setters, the movement specialists, the dial painters. Together they create what no machine can replicate.
              </p>
            </div>
          </Reveal>
          <Reveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              {ABOUT_GALLERY.map((img,i)=>(
                <motion.div key={i} className="relative overflow-hidden" style={{height:i%2===0?"200px":"250px",...GLASS}}
                  whileHover={{scale:1.02}} transition={{duration:.4}}>
                  <SmartImage src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-700 hover:scale-110" sizes="250px"/>
                  <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.5),transparent)"}}/>
                  <div className="absolute bottom-3 left-3 text-[9px] tracking-widest uppercase" style={{color:"rgba(201,168,76,.6)"}}>{img.alt}</div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mb-24">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3" style={{fontFamily:"var(--font-playfair)"}}>Our <span style={G}>Values</span></h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {title:"Obsession",icon:"⌚",desc:"We are obsessed with perfection. Every surface is inspected under 40× magnification. Every movement tested for 500 hours before leaving the atelier."},
              {title:"Heritage",icon:"🏛️",desc:"We honour three centuries of tradition. Our techniques are passed from master to apprentice in an unbroken chain stretching back to 1847."},
              {title:"Innovation",icon:"✦",desc:"We embrace the future. While our spirit is traditional, our materials and movements incorporate the very latest advances in horological science."},
            ].map((v,i)=>(
              <Reveal key={v.title} delay={i*.1}>
                <div className="p-8 text-center h-full" style={GLASS}>
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{v.title}</h3>
                  <p className="text-sm leading-relaxed" style={{color:"rgba(255,255,255,.4)"}}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-14" style={{fontFamily:"var(--font-playfair)"}}>
              A <span style={G}>Legacy</span> Written in Time
            </h2>
          </Reveal>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-px" style={{background:"linear-gradient(180deg,transparent,rgba(201,168,76,.25),transparent)"}}/>
            <div className="space-y-8 sm:space-y-12">
              {TIMELINE.map((item,i)=>(
                <Reveal key={item.year} delay={i*.1} direction={i%2===0?"left":"right"}>
                  <div className={`relative flex items-start gap-6 sm:gap-0 ${i%2===0?"sm:flex-row":"sm:flex-row-reverse"}`}>
                    <div className={`flex-1 pl-12 sm:pl-0 ${i%2===0?"sm:pr-12 sm:text-right":"sm:pl-12"}`}>
                      <div className="p-5 sm:p-6 inline-block w-full sm:max-w-sm" style={GLASS}>
                        <div className="text-2xl sm:text-3xl font-bold mb-1" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{item.year}</div>
                        <div className="text-white font-semibold text-sm sm:text-base mb-2">{item.event}</div>
                        <p className="text-xs sm:text-sm leading-relaxed" style={{color:"rgba(255,255,255,.38)"}}>{item.desc}</p>
                      </div>
                    </div>
                    <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full" style={{background:"#c9a84c",border:"2px solid #050505",boxShadow:"0 0 12px rgba(201,168,76,.6)"}}/>
                    <div className="hidden sm:block flex-1"/>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <Reveal>
          <div className="text-center p-10 sm:p-14" style={GLASS}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>Ready to Own a Piece of <span style={G}>History?</span></h2>
            <p className="text-lg italic mb-8 max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.45)"}}>
              Explore our current collection and find the timepiece that speaks to your soul.
            </p>
            <Link href="/collections">
              <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                className="inline-flex items-center gap-3 px-10 py-4 text-black text-xs font-bold tracking-[0.3em] uppercase cursor-pointer"
                style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                Explore Collection <FiArrowRight size={13}/>
              </motion.div>
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
