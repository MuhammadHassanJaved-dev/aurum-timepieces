"use client";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FiStar, FiChevronLeft, FiChevronRight, FiArrowRight, FiCheck, FiInstagram, FiTwitter, FiFacebook, FiYoutube, FiArrowUp } from "react-icons/fi";
import { GiGears, GiDiamonds, GiWaterDrop, GiTrophy, GiHourglass,  GiDiploma } from "react-icons/gi";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";
import { STATS, TESTIMONIALS, ABOUT_GALLERY, TIMELINE, formatPrice } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};

/* ── Stats ── */
export function StatsSection() {
  const {ref,inView}=useInView({triggerOnce:true,threshold:.3});
  return (
    <section className="relative py-16 sm:py-20 overflow-hidden" style={{background:"#0a0a0a"}}>
      <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.3),transparent)"}}/>
      <div className="absolute bottom-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.3),transparent)"}}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s,i)=>(
            <Reveal key={s.label} delay={i*.1}>
              <div className="text-center group">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2" style={{fontFamily:"var(--font-playfair)",...G}}>
                  {inView?<CountUp end={s.value} duration={2.5} delay={i*.2} separator=","/>:"0"}{s.suffix}
                </div>
                <div className="text-[10px] sm:text-xs tracking-[0.35em] uppercase" style={{color:"rgba(255,255,255,.3)"}}>{s.label}</div>
                <div className="mt-3 h-px mx-auto transition-all duration-500 group-hover:w-16" style={{width:"28px",background:"rgba(201,168,76,.3)"}}/>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Features ── */
const FEATS=[
  {icon:GiGears,    title:"Swiss Movement",    detail:"COSC",      desc:"Every calibre handcrafted in our Geneva atelier by master watchmakers with decades of expertise."},
  {icon:GiDiamonds, title:"Sapphire Crystal",  detail:"9H",        desc:"Scratch-resistant domed sapphire glass with anti-reflective multi-coating on both surfaces."},
  {icon:GiWaterDrop,title:"Water Resistant",   detail:"500m",      desc:"Precision-tested water resistance from 30m to 500m depending on the collection chosen."},
  {icon:GiTrophy,   title:"Limited Production",detail:"Numbered",  desc:"Each watch produced in strictly numbered editions ensuring rarity and collectible investment value."},
  {icon:GiHourglass,title:"72h Power Reserve", detail:"72 Hours",  desc:"Advanced mainspring architecture providing extended autonomous operation without winding."},
  {icon: GiDiploma,title:"COSC Certified",  detail:"Certified", desc:"Official chronometer certification ensuring accuracy of -4/+6 seconds per day."},
];
export function FeaturesSection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden" style={{background:"#0a0a0a"}}>
      <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.2),transparent)"}}/>
      <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 70% 50% at 50% 50%,rgba(201,168,76,.04) 0%,transparent 70%)"}}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Unparalleled Craft</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>The <span style={G}>Aurum</span> Standard</h2>
            <p className="text-lg sm:text-xl italic max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.32)"}}>Six pillars of excellence, thousands of hours of devotion</p>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATS.map((f,i)=>(
            <Reveal key={f.title} delay={i*.09}>
              <motion.div className="relative group p-6 sm:p-8 h-full overflow-hidden cursor-default" style={GLASS}
                whileHover={{borderColor:"rgba(201,168,76,.4)"}} transition={{duration:.3}}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{background:"radial-gradient(ellipse at center,rgba(201,168,76,.06) 0%,transparent 70%)"}}/>
                <div className="relative w-14 h-14 mb-6 flex items-center justify-center"
                  style={{border:"1px solid rgba(201,168,76,.2)",background:"rgba(201,168,76,.05)"}}>
                  <f.icon size={26} style={{color:"#c9a84c"}}/>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#c9a84c] transition-colors duration-300"
                      style={{fontFamily:"var(--font-playfair)"}}>{f.title}</h3>
                    <span className="text-[9px] tracking-widest uppercase px-2 py-0.5" style={{color:"rgba(201,168,76,.5)",border:"1px solid rgba(201,168,76,.18)"}}>{f.detail}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{color:"rgba(255,255,255,.32)"}}>{f.desc}</p>
                </div>
                <div className="absolute top-3 right-3 w-4 h-4" style={{borderTop:"1px solid rgba(201,168,76,.2)",borderRight:"1px solid rgba(201,168,76,.2)"}}/>
                <div className="absolute bottom-3 left-3 w-4 h-4" style={{borderBottom:"1px solid rgba(201,168,76,.2)",borderLeft:"1px solid rgba(201,168,76,.2)"}}/>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={.4}>
          <div className="mt-16 flex justify-center">
            <div className="inline-flex items-center gap-6 px-8 py-4" style={GLASS}>
              {["COSC","ISO","Geneva"].map((b,i)=>(
                <div key={b} className="flex items-center gap-6">
                  {i>0&&<div className="w-px h-8" style={{background:"rgba(201,168,76,.2)"}}/>}
                  <div className="text-center">
                    <div className="text-2xl font-bold" style={{fontFamily:"var(--font-playfair)",...G}}>{b}</div>
                    <div className="text-[9px] tracking-widest uppercase" style={{color:"rgba(255,255,255,.28)"}}>Certified</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── About ── */
export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28 overflow-hidden" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Our Heritage</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>
              Three Centuries of <span style={G}>Excellence</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20 sm:mb-28">
          <div>
            <Reveal direction="left">
              <p className="text-lg sm:text-xl italic leading-relaxed mb-6" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.6)"}}>
                "We do not make watches. We compose time. We give it weight, beauty, and soul."
              </p>
            </Reveal>
            <Reveal delay={.1} direction="left">
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{color:"rgba(255,255,255,.35)"}}>
                Since 1847, AURUM has occupied a singular position in the watchmaking firmament. Our Geneva atelier is home to forty-three master craftspeople who collectively represent over 800 years of combined horological experience.
              </p>
            </Reveal>
            <Reveal delay={.2} direction="left">
              <p className="text-sm sm:text-base leading-relaxed mb-8" style={{color:"rgba(255,255,255,.35)"}}>
                Every timepiece that leaves our doors has passed through at least twelve pairs of hands. This is not manufacturing. This is devotion, crystallised into metal and glass.
              </p>
            </Reveal>
            <Reveal delay={.3} direction="left">
              <Link href="/about">
                <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                  className="inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-[0.3em] uppercase text-black cursor-pointer"
                  style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                  Read Our Full Story <FiArrowRight size={13}/>
                </motion.div>
              </Link>
            </Reveal>
          </div>

          <Reveal delay={.2} direction="right">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {ABOUT_GALLERY.map((img,i)=>(
                <motion.div key={i} className="relative overflow-hidden glass" style={{height:i%2===0?"180px":"220px"}}
                  whileHover={{scale:1.02}} transition={{duration:.4}}>
                  <SmartImage src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-700 hover:scale-110" sizes="250px"/>
                  <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.6),transparent)"}}/>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Timeline */}
        <Reveal><h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12 sm:mb-16" style={{fontFamily:"var(--font-playfair)"}}>A <span style={G}>Legacy</span> Written in Time</h3></Reveal>
        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-px" style={{background:"linear-gradient(180deg,transparent,rgba(201,168,76,.2),transparent)"}}/>
          <div className="space-y-8 sm:space-y-12">
            {TIMELINE.map((item,i)=>(
              <Reveal key={item.year} delay={i*.1} direction={i%2===0?"left":"right"}>
                <div className={`relative flex items-start gap-6 sm:gap-0 ${i%2===0?"sm:flex-row":"sm:flex-row-reverse"}`}>
                  <div className={`flex-1 pl-12 sm:pl-0 ${i%2===0?"sm:pr-12 sm:text-right":"sm:pl-12"}`}>
                    <div className="p-5 sm:p-6 inline-block w-full sm:max-w-sm" style={GLASS}>
                      <div className="text-2xl sm:text-3xl font-bold mb-1" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{item.year}</div>
                      <div className="text-white font-semibold text-sm sm:text-base mb-2">{item.event}</div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{color:"rgba(255,255,255,.35)"}}>{item.desc}</p>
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
    </section>
  );
}

/* ── Testimonials ── */
export function TestimonialsSection() {
  const [active,setActive]=useState(0);
  const [dir,setDir]=useState(1);
  useEffect(()=>{
    const id=setInterval(()=>{setDir(1);setActive(i=>(i+1)%TESTIMONIALS.length);},5000);
    return()=>clearInterval(id);
  },[]);
  const prev=()=>{setDir(-1);setActive(i=>(i-1+TESTIMONIALS.length)%TESTIMONIALS.length);};
  const next=()=>{setDir(1); setActive(i=>(i+1)%TESTIMONIALS.length);};
  const V={enter:(d:number)=>({x:d>0?100:-100,opacity:0,scale:.95}),center:{x:0,opacity:1,scale:1},exit:(d:number)=>({x:d>0?-100:100,opacity:0,scale:.95})};

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden" style={{background:"#0a0a0a"}}>
      <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.2),transparent)"}}/>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Client Voices</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>Words of <span style={G}>Distinction</span></h2>
          </Reveal>
        </div>

        <div className="relative overflow-hidden min-h-[300px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={active} custom={dir} variants={V} initial="enter" animate="center" exit="exit"
              transition={{duration:.5,ease:[0.23,1,0.32,1]}} className="absolute inset-0">
              <div className="p-8 sm:p-10 lg:p-12 h-full" style={GLASS}>
                <div className="flex gap-1 mb-6">
                  {Array.from({length:TESTIMONIALS[active].rating},(_,i)=>(
                    <FiStar key={i} size={16} style={{color:"#c9a84c",fill:"#c9a84c"}}/>
                  ))}
                </div>
                <div className="absolute top-4 left-8 font-display text-8xl leading-none select-none" style={{color:"rgba(201,168,76,.08)",fontFamily:"var(--font-playfair)"}}>"</div>
                <p className="text-lg sm:text-xl lg:text-2xl italic leading-relaxed mb-8 relative z-10" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.8)"}}>
                  {TESTIMONIALS[active].text}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0" style={{border:"2px solid rgba(201,168,76,.3)"}}>
                    <SmartImage src={TESTIMONIALS[active].avatar} alt={TESTIMONIALS[active].name} fill className="object-cover" sizes="48px"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-semibold text-sm sm:text-base">{TESTIMONIALS[active].name}</div>
                    <div className="text-xs sm:text-sm truncate" style={{color:"rgba(255,255,255,.4)"}}>{TESTIMONIALS[active].role}</div>
                  </div>
                  <div className="pl-4" style={{borderLeft:"1px solid rgba(201,168,76,.2)"}}>
                    <div className="text-[9px] tracking-widest uppercase" style={{color:"rgba(201,168,76,.5)"}}>Wearing</div>
                    <div className="text-xs sm:text-sm font-medium" style={{color:"#c9a84c"}}>{TESTIMONIALS[active].watch}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {TESTIMONIALS.map((_,i)=>(
              <button key={i} onClick={()=>{setDir(i>active?1:-1);setActive(i);}}
                className="h-1.5 transition-all duration-300" style={{width:i===active?"32px":"8px",background:i===active?"#c9a84c":"rgba(255,255,255,.2)"}}/>
            ))}
          </div>
          <div className="flex gap-3">
            {[{fn:prev,icon:FiChevronLeft},{fn:next,icon:FiChevronRight}].map(({fn,icon:Icon},i)=>(
              <button key={i} onClick={fn} className="w-10 h-10 flex items-center justify-center transition-all duration-300"
                style={{border:"1px solid rgba(201,168,76,.2)",color:"rgba(201,168,76,.5)"}}
                onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor="#c9a84c";(e.currentTarget as HTMLElement).style.color="#c9a84c";}}
                onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,.2)";(e.currentTarget as HTMLElement).style.color="rgba(201,168,76,.5)";}}>
                <Icon size={16}/>
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-4 gap-4 mt-10">
          {TESTIMONIALS.map((t,i)=>(
            <motion.button key={t.id} onClick={()=>{setDir(i>active?1:-1);setActive(i);}}
              className="text-left p-4 transition-all duration-300"
              style={i===active?GLASS:{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.05)"}}>
              <div className="flex items-center gap-2 mb-2">
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <SmartImage src={t.avatar} alt={t.name} fill className="object-cover" sizes="32px"/>
                </div>
                <div className="text-xs text-white/60 font-medium truncate">{t.name.split(" ")[0]}</div>
              </div>
              <p className="text-[10px] leading-relaxed line-clamp-2" style={{color:"rgba(255,255,255,.3)"}}>{t.text.substring(0,65)}…</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Newsletter ── */
export function NewsletterSection() {
  const [email,setEmail]=useState("");
  const [done,setDone]=useState(false);
  const [loading,setLoading]=useState(false);
  const submit=async(e:React.FormEvent)=>{
    e.preventDefault();
    if(!email)return;
    setLoading(true);
    await new Promise(r=>setTimeout(r,1200));
    setLoading(false);setDone(true);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden" style={{background:"#050505"}}>
      <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 60% 50% at 50% 50%,rgba(201,168,76,.06) 0%,transparent 70%)"}}/>
      <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.3),transparent)"}}/>
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" style={{zIndex:10}}>
        <Reveal>
          <div className="text-center mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Join The Circle</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>Enter The <span style={G}>Inner Circle</span></h2>
            <p className="text-lg sm:text-xl italic leading-relaxed max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.38)"}}>
              Private previews, exclusive commissions, and first access to limited editions.
            </p>
          </div>
        </Reveal>
        <Reveal delay={.2}>
          <div className="p-8 sm:p-10 lg:p-12" style={GLASS}>
            <AnimatePresence mode="wait">
              {!done?(
                <motion.form key="form" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,y:-20}} onSubmit={submit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {["First Name","Last Name"].map(l=>(
                      <div key={l}>
                        <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>{l}</label>
                        <input type="text" placeholder={l==="First Name"?"Alexandre":"Marchand"}
                          className="w-full px-4 py-3.5 text-sm text-white transition-all duration-300"
                          style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.18)"}}
                          onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                          onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Email Address</label>
                    <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@address.com" required
                      className="w-full px-4 py-3.5 text-sm text-white transition-all duration-300"
                      style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.18)"}}
                      onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                      onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                  </div>
                  <motion.button type="submit" disabled={loading} whileHover={{scale:loading?1:1.02}} whileTap={{scale:loading?1:.98}}
                    className="w-full py-4 text-black text-xs font-bold tracking-[0.32em] uppercase flex items-center justify-center gap-3 disabled:opacity-70"
                    style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                    {loading?<div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"/>:<>Request Membership<FiArrowRight size={13}/></>}
                  </motion.button>
                  <p className="text-[10px] text-center" style={{color:"rgba(255,255,255,.2)"}}>No spam. Your privacy is sacred to us.</p>
                </motion.form>
              ):(
                <motion.div key="ok" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.5}} className="text-center py-8">
                  <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:200,delay:.1}}
                    className="w-16 h-16 mx-auto mb-6 flex items-center justify-center" style={{border:"2px solid #c9a84c"}}>
                    <FiCheck size={24} style={{color:"#c9a84c"}}/>
                  </motion.div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3" style={{fontFamily:"var(--font-playfair)",...G}}>Welcome to the Circle</h3>
                  <p className="text-lg italic" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.4)"}}>
                    Your invitation has been received.<br/>Expect a welcome package within 48 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Footer ── */
const FOOTER_LINKS={
  Collections:["Classic","Modern","Skeleton","Chronograph","Limited Edition"],
  Company:["Our Story","Atelier","Sustainability","Press","Careers"],
  Services:["Bespoke","Servicing","Authentication","Insurance","Valuations"],
  Legal:["Privacy Policy","Terms of Use","Cookie Policy","Accessibility"],
};
const SOCIALS=[{Icon:FiInstagram,label:"Instagram"},{Icon:FiTwitter,label:"Twitter"},{Icon:FiFacebook,label:"Facebook"},{Icon:FiYoutube,label:"YouTube"}];

export function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{background:"#050505",borderTop:"1px solid rgba(201,168,76,.1)"}}>
      <div className="absolute top-0 inset-x-0 h-px" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.3),transparent)"}}/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="py-16 sm:py-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Reveal>
              <Link href="/" className="flex flex-col mb-5">
                <span className="text-3xl font-bold tracking-[0.32em] mb-1 gold-text" style={{fontFamily:"var(--font-playfair)"}}>AURUM</span>
                <span className="text-[8px] tracking-[0.5em] uppercase" style={{color:"rgba(201,168,76,.35)"}}>Haute Horlogerie · Est. 1847</span>
              </Link>
              <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{color:"rgba(255,255,255,.22)"}}>
                Crafting extraordinary timepieces for those who understand that true luxury lies not in what you wear, but in what endures.
              </p>
              <div className="flex gap-2">
                {SOCIALS.map(({Icon,label})=>(
                  <motion.a key={label} href="#" aria-label={label} whileHover={{scale:1.1}} whileTap={{scale:.95}}
                    className="w-9 h-9 flex items-center justify-center transition-colors duration-300"
                    style={{border:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.28)"}}
                    onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color="#c9a84c"}
                    onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.28)"}>
                    <Icon size={15}/>
                  </motion.a>
                ))}
              </div>
            </Reveal>
          </div>
          {Object.entries(FOOTER_LINKS).map(([cat,links],ci)=>(
            <div key={cat}>
              <Reveal delay={ci*.07}>
                <h4 className="text-[10px] tracking-[0.42em] uppercase mb-5 font-semibold" style={{color:"rgba(201,168,76,.55)"}}>{cat}</h4>
                <ul className="space-y-3">
                  {links.map(link=>(
                    <li key={link}>
                      <Link href="#" className="text-sm transition-colors duration-300 inline-block" style={{color:"rgba(255,255,255,.28)"}}
                        onMouseEnter={e=>(e.target as HTMLElement).style.color="#c9a84c"}
                        onMouseLeave={e=>(e.target as HTMLElement).style.color="rgba(255,255,255,.28)"}>
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
        <div className="h-px w-full" style={{background:"linear-gradient(90deg,transparent,rgba(201,168,76,.15),transparent)"}}/>
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs tracking-wider text-center sm:text-left" style={{color:"rgba(255,255,255,.18)"}}>© {new Date().getFullYear()} AURUM SA, Geneva. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <span className="text-xs hidden sm:block" style={{color:"rgba(255,255,255,.14)"}}>Made in Switzerland 🇨🇭</span>
            <motion.button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} whileHover={{scale:1.1}} whileTap={{scale:.95}}
              className="w-10 h-10 flex items-center justify-center transition-colors duration-300"
              style={{border:"1px solid rgba(255,255,255,.08)",color:"rgba(255,255,255,.28)"}}
              onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.color="#c9a84c";}}
              onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.28)";}}>
              <FiArrowUp size={16}/>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
