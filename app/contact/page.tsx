"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheck, FiArrowRight } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};
const INP="w-full px-4 py-3.5 text-sm text-white outline-none transition-all duration-300";
const IS={background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.18)"};

export default function ContactPage() {
  const [form,setForm]=useState({name:"",email:"",subject:"",message:""});
  const [sent,setSent]=useState(false);
  const [loading,setLoading]=useState(false);

  const update=(k:keyof typeof form,v:string)=>setForm(p=>({...p,[k]:v}));

  const submit = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);

  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_FORM!,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    if (response.ok) {
      setSent(true);
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } else {
      alert("Failed to send message.");
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  } finally {
    setLoading(false);
  }
};

  const CONTACTS=[
    {icon:FiMapPin, label:"Atelier",   value:"12 Rue du Rhône, 1204 Geneva, Switzerland"},
    {icon:FiPhone,  label:"Telephone", value:"+41 22 000 1847"},
    {icon:FiMail,   label:"Email",     value:"maison@aurum-watches.com"},
    {icon:FiClock,  label:"Hours",     value:"Mon–Sat: 10:00–18:00 CET"},
  ];

  const SUBJECTS=["General Inquiry","Bespoke Commission","Servicing & Repair","Press & Media","Private Viewing","Other"];

  return (
    <div className="pt-24 pb-20 min-h-screen" style={{background:"#050505"}}>
      {/* Hero */}
      <div className="relative py-16 sm:py-24 overflow-hidden" style={{background:"#0a0a0a",borderBottom:"1px solid rgba(201,168,76,.1)"}}>
        <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 60% 60% at 50% 50%,rgba(201,168,76,.07) 0%,transparent 70%)"}}/>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative" style={{zIndex:10}}>
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Speak With Us</span>
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>
              Get in <span style={G}>Touch</span>
            </h1>
            <p className="text-lg sm:text-xl italic leading-relaxed max-w-xl mx-auto" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.45)"}}>
              Whether you seek a bespoke commission or simply wish to know more, our team is at your service.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left info */}
          <div className="lg:col-span-2 space-y-6">
            <Reveal direction="left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>
                Visit Our <span style={G}>Atelier</span>
              </h2>
              <p className="text-sm leading-relaxed mb-8" style={{color:"rgba(255,255,255,.4)"}}>
                Our Geneva maison welcomes collectors and enthusiasts by appointment. Experience our full collection in an intimate, private setting with our dedicated advisors.
              </p>
            </Reveal>

            <div className="space-y-4">
              {CONTACTS.map((c,i)=>(
                <Reveal key={c.label} delay={i*.08} direction="left">
                  <div className="flex items-start gap-4 p-4" style={GLASS}>
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.2)"}}>
                      <c.icon size={16} style={{color:"#c9a84c"}}/>
                    </div>
                    <div>
                      <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.5)"}}>{c.label}</div>
                      <div className="text-sm text-white">{c.value}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Map placeholder */}
            <Reveal delay={.3} direction="left">
              <div className="relative h-48 overflow-hidden" style={GLASS}>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <FiMapPin size={24} style={{color:"#c9a84c"}}/>
                  <div className="text-sm text-white">12 Rue du Rhône</div>
                  <div className="text-xs" style={{color:"rgba(255,255,255,.4)"}}>Geneva, Switzerland</div>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                    className="mt-2 text-[10px] tracking-widest uppercase transition-colors hover:text-white" style={{color:"#c9a84c"}}>
                    Open in Maps
                  </a>
                </div>
                {/* Grid decoration */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage:"linear-gradient(rgba(201,168,76,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.3) 1px,transparent 1px)",
                  backgroundSize:"30px 30px"
                }}/>
              </div>
            </Reveal>
          </div>

          {/* Right form */}
          <div className="lg:col-span-3">
            <Reveal direction="right">
              <div className="p-8 sm:p-10" style={GLASS}>
                <AnimatePresence mode="wait">
                  {!sent ? (
                    <motion.form key="form" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,y:-20}}
                      onSubmit={submit} className="space-y-5">
                      <h2 className="text-2xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>Send a Message</h2>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Your Name</label>
                          <input type="text" value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Alexandre Marchand" required
                            className={INP} style={IS}
                            onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                            onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                        </div>
                        <div>
                          <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Email Address</label>
                          <input type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="your@email.com" required
                            className={INP} style={IS}
                            onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                            onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                        </div>
                      </div>

                      <div>
                        <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Subject</label>
                        <select value={form.subject} onChange={e=>update("subject",e.target.value)} required
                          className={INP} style={IS}
                          onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                          onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}>
                          <option value="" style={{background:"#111"}}>Select a subject…</option>
                          {SUBJECTS.map(s=><option key={s} value={s} style={{background:"#111"}}>{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Message</label>
                        <textarea value={form.message} onChange={e=>update("message",e.target.value)} rows={6}
                          placeholder="Tell us how we may assist you…" required
                          className={INP} style={{...IS,resize:"none"}}
                          onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                          onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                      </div>

                      <motion.button type="submit" disabled={loading}
                        whileHover={{scale:loading?1:1.02}} whileTap={{scale:loading?1:.98}}
                        className="w-full py-4 text-black text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 disabled:opacity-70"
                        style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                        {loading
                          ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"/>
                          : <>Send Message <FiArrowRight size={13}/></>}
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.div key="ok" initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:.5}}
                      className="text-center py-12">
                      <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:200,delay:.1}}
                        className="w-16 h-16 mx-auto mb-6 flex items-center justify-center" style={{border:"2px solid #c9a84c"}}>
                        <FiCheck size={28} style={{color:"#c9a84c"}}/>
                      </motion.div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-3" style={{fontFamily:"var(--font-playfair)",...G}}>Message Received</h3>
                      <p className="text-lg italic mb-2" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.55)"}}>
                        Thank you, {form.name.split(" ")[0]}.
                      </p>
                      <p className="text-sm mb-8" style={{color:"rgba(255,255,255,.35)"}}>
                        A member of our team will respond to {form.email} within one business day.
                      </p>
                      <button onClick={()=>{setSent(false);setForm({name:"",email:"",subject:"",message:""});}}
                        className="text-xs tracking-widest uppercase transition-colors hover:text-[#c9a84c]" style={{color:"rgba(255,255,255,.3)"}}>
                        Send Another Message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
