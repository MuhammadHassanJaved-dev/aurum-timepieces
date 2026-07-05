"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FiHeart, FiShoppingCart, FiStar, FiEye } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import { useCartStore } from "@/components/store/cartStore";
import { Watch, formatPrice } from "@/lib/data";

export default function WatchCard({ watch, index=0 }: { watch: Watch; index?: number }) {
  const [hovered, setHovered] = useState(false);
  const addItem    = useCartStore(s => s.addItem);
  const toggleWish = useCartStore(s => s.toggleWish);
  const isWished   = useCartStore(s => s.isWished(watch.id));

  return (
    <motion.div
      initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:index*.1,ease:[0.23,1,0.32,1]}}
      onHoverStart={()=>setHovered(true)} onHoverEnd={()=>setHovered(false)}
      className="group relative overflow-hidden"
      style={{background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"}}
      whileHover={{y:-8,borderColor:"rgba(201,168,76,0.35)"}}
    >
      {watch.badge && (
        <div className="absolute top-3 left-3 z-20 px-2.5 py-1 text-black text-[9px] font-bold tracking-[0.3em] uppercase" style={{background:"#c9a84c"}}>
          {watch.badge}
        </div>
      )}
      <button onClick={()=>toggleWish(watch.id)}
        className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center transition-all duration-300"
        style={{background:"rgba(5,5,5,0.6)",border:"1px solid rgba(201,168,76,0.15)"}}>
        <FiHeart size={13} style={{color:isWished?"#e84040":"rgba(255,255,255,0.5)",fill:isWished?"#e84040":"none"}}/>
      </button>

      <div className="relative h-52 sm:h-60 overflow-hidden" style={{background:"#111"}}>
        <SmartImage
          src={hovered ? watch.hoverImage : watch.image}
          alt={watch.name} fill
          className="object-cover transition-all duration-700 group-hover:scale-110"
          sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
        />
        <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.7),transparent 50%)"}}/>
        <motion.div className="absolute inset-0" style={{background:"radial-gradient(ellipse at center,rgba(201,168,76,.08),transparent)"}} animate={{opacity:hovered?1:0}}/>

        <AnimatePresence>
          {hovered && (
            <Link href={`/collections/${watch.slug}`}>
              <motion.div
                initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.3em] uppercase whitespace-nowrap cursor-pointer"
                style={{background:"rgba(5,5,5,.85)",backdropFilter:"blur(10px)",border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}
              >
                <FiEye size={11}/> View Details
              </motion.div>
            </Link>
          )}
        </AnimatePresence>
      </div>

      <div className="p-5">
        <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.55)"}}>{watch.collection}</div>
        <Link href={`/collections/${watch.slug}`}>
          <h3 className="font-display text-lg font-semibold text-white mb-1 hover:text-[#c9a84c] transition-colors cursor-pointer" style={{fontFamily:"var(--font-playfair)"}}>{watch.name}</h3>
        </Link>
        <p className="text-xs leading-relaxed mb-3" style={{color:"rgba(255,255,255,.3)"}}>{watch.description}</p>

        <div className="flex items-center gap-1 mb-4">
          {Array.from({length:5},(_,i)=>(
            <FiStar key={i} size={10} style={{color:i<Math.floor(watch.rating)?"#c9a84c":"rgba(255,255,255,.18)",fill:i<Math.floor(watch.rating)?"#c9a84c":"none"}}/>
          ))}
          <span className="text-[10px] ml-1" style={{color:"rgba(255,255,255,.3)"}}>({watch.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-lg" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(watch.price)}</div>
            {watch.originalPrice && <div className="text-xs line-through" style={{color:"rgba(255,255,255,.3)"}}>{formatPrice(watch.originalPrice)}</div>}
          </div>
          <motion.button
            whileHover={{scale:1.05}} whileTap={{scale:.95}}
            onClick={()=>addItem(watch)}
            className="flex items-center gap-2 px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase transition-all duration-300"
            style={{background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}
            onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.background="#c9a84c";el.style.color="#050505";}}
            onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.background="rgba(201,168,76,.1)";el.style.color="#c9a84c";}}
          >
            <FiShoppingCart size={12}/> Add
          </motion.button>
        </div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 p-4 grid grid-cols-3 gap-2"
        style={{background:"rgba(5,5,5,.96)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(201,168,76,.1)"}}
        initial={{y:"100%"}} animate={{y:hovered?"0%":"100%"}} transition={{duration:.3,ease:[0.23,1,0.32,1]}}
      >
        {Object.entries(watch.specs).slice(0,3).map(([k,v])=>(
          <div key={k} className="text-center">
            <div className="text-[8px] tracking-widest uppercase mb-0.5" style={{color:"rgba(255,255,255,.3)"}}>{k}</div>
            <div className="text-[10px] font-medium leading-tight" style={{color:"#c9a84c"}}>{v}</div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
