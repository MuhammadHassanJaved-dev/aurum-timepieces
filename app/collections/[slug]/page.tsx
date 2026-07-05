"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingCart, FiStar, FiArrowLeft, FiCheck, FiTruck, FiShield } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import WatchCard from "@/components/ui/WatchCard";
import { useCartStore } from "@/components/store/cartStore";
import { WATCHES, formatPrice } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};

export default function WatchPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const watch = WATCHES.find(w => w.slug === slug);
  const related = WATCHES.filter(w => w.slug !== slug && w.collection === watch?.collection).slice(0, 3);

  const addItem    = useCartStore(s => s.addItem);
  const toggleWish = useCartStore(s => s.toggleWish);
  const isWished   = useCartStore(s => watch ? s.isWished(watch.id) : false);

  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  if (!watch) return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{background:"#050505"}}>
      <p className="text-white/40 text-xl mb-6">Watch not found</p>
      <button onClick={()=>router.push("/collections")} className="gold-btn px-8 py-3 text-xs">Back to Collections</button>
    </div>
  );

  const images = [watch.image, watch.hoverImage];

  const handleAdd = () => {
    addItem(watch);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-24 pb-20" style={{background:"#050505",minHeight:"100vh"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-xs" style={{color:"rgba(255,255,255,.3)"}}>
          <button onClick={()=>router.push("/")} className="hover:text-[#c9a84c] transition-colors">Home</button>
          <span>/</span>
          <button onClick={()=>router.push("/collections")} className="hover:text-[#c9a84c] transition-colors">Collections</button>
          <span>/</span>
          <span style={{color:"#c9a84c"}}>{watch.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Images */}
          <div>
            <div className="relative h-[400px] sm:h-[500px] mb-4 overflow-hidden glass">
              <SmartImage src={images[activeImg]} alt={watch.name} fill className="object-cover transition-all duration-700" sizes="(max-width:1024px) 100vw, 50vw"/>
              {watch.badge&&<div className="absolute top-4 left-4 px-3 py-1 text-black text-[10px] font-bold tracking-widest uppercase" style={{background:"#c9a84c"}}>{watch.badge}</div>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {images.map((img,i)=>(
                <button key={i} onClick={()=>setActiveImg(i)}
                  className="relative h-24 overflow-hidden transition-all duration-300"
                  style={{border:activeImg===i?"1px solid #c9a84c":"1px solid rgba(201,168,76,.15)"}}>
                  <SmartImage src={img} alt={`View ${i+1}`} fill className="object-cover" sizes="200px"/>
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <div className="text-[10px] tracking-[0.5em] uppercase mb-2" style={{color:"rgba(201,168,76,.6)"}}>{watch.collection}</div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3" style={{fontFamily:"var(--font-playfair)"}}>{watch.name}</h1>

            <div className="flex items-center gap-2 mb-5">
              {Array.from({length:5},(_,i)=>(
                <FiStar key={i} size={14} style={{color:i<Math.floor(watch.rating)?"#c9a84c":"rgba(255,255,255,.2)",fill:i<Math.floor(watch.rating)?"#c9a84c":"none"}}/>
              ))}
              <span className="text-sm" style={{color:"rgba(255,255,255,.4)"}}>({watch.reviews} reviews)</span>
            </div>

            <div className="flex items-end gap-4 mb-6">
              <div className="text-3xl sm:text-4xl font-bold" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(watch.price)}</div>
              {watch.originalPrice&&<div className="text-lg line-through mb-1" style={{color:"rgba(255,255,255,.3)"}}>{formatPrice(watch.originalPrice)}</div>}
            </div>

            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{color:"rgba(255,255,255,.5)"}}>{watch.longDescription}</p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {Object.entries(watch.specs).map(([k,v])=>(
                <div key={k} className="p-3" style={GLASS}>
                  <div className="text-[9px] tracking-widest uppercase mb-1" style={{color:"rgba(201,168,76,.5)"}}>{k}</div>
                  <div className="text-xs font-medium text-white">{v}</div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="mb-8">
              <div className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{color:"rgba(201,168,76,.5)"}}>Key Features</div>
              <div className="space-y-2">
                {watch.features.map(f=>(
                  <div key={f} className="flex items-center gap-2 text-sm" style={{color:"rgba(255,255,255,.6)"}}>
                    <FiCheck size={13} style={{color:"#c9a84c",flexShrink:0}}/> {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:.98}} onClick={handleAdd}
                className="flex-1 py-4 text-black text-xs font-bold tracking-[0.28em] uppercase flex items-center justify-center gap-2 transition-all duration-300"
                style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                {added?<><FiCheck size={14}/> Added!</>:<><FiShoppingCart size={14}/> Add to Cart</>}
              </motion.button>
              <button onClick={()=>toggleWish(watch.id)}
                className="w-14 flex items-center justify-center transition-all duration-300"
                style={{border:"1px solid rgba(201,168,76,.3)",color:isWished?"#e84040":"rgba(255,255,255,.5)"}}>
                <FiHeart size={18} style={{fill:isWished?"#e84040":"none"}}/>
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3">
              {[{icon:FiTruck,t:"Free Shipping",s:"Worldwide insured delivery"},{icon:FiShield,t:"5-Year Warranty",s:"Full movement guarantee"}].map(b=>(
                <div key={b.t} className="flex items-start gap-3 p-3" style={GLASS}>
                  <b.icon size={16} style={{color:"#c9a84c",flexShrink:0,marginTop:2}}/>
                  <div>
                    <div className="text-white text-xs font-semibold">{b.t}</div>
                    <div className="text-[10px]" style={{color:"rgba(255,255,255,.4)"}}>{b.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length>0&&(
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>You May Also Like</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((w,i)=><WatchCard key={w.id} watch={w} index={i}/>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
