"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiHeart, FiShoppingCart, FiArrowRight } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import { useCartStore } from "@/components/store/cartStore";
import { WATCHES, formatPrice } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};

export default function WishlistPage() {
  const { wishlist, toggleWish, addItem } = useCartStore();
  const items = WATCHES.filter(w => wishlist.includes(w.id));

  return (
    <div className="pt-28 pb-20 min-h-screen" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Saved Pieces</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>
            My <span style={G}>Wishlist</span>
          </h1>
        </div>

        {items.length === 0 ? (
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center py-24">
            <FiHeart size={48} className="mx-auto mb-6" style={{color:"rgba(201,168,76,.3)"}}/>
            <h2 className="text-2xl font-bold text-white mb-3" style={{fontFamily:"var(--font-playfair)"}}>Your wishlist is empty</h2>
            <p className="mb-8" style={{color:"rgba(255,255,255,.4)"}}>Save your favourite timepieces for later</p>
            <Link href="/collections">
              <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                className="inline-flex items-center gap-3 px-10 py-4 text-black text-xs font-bold tracking-[0.3em] uppercase cursor-pointer"
                style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                Explore Collection <FiArrowRight size={13}/>
              </motion.div>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((watch,i)=>(
              <motion.div key={watch.id} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:i*.08}}
                className="group relative overflow-hidden" style={GLASS}
                whileHover={{y:-6,borderColor:"rgba(201,168,76,.35)"}}>
                <Link href={`/collections/${watch.slug}`} className="block relative h-52 overflow-hidden" style={{background:"#111"}}>
                  <SmartImage src={watch.image} alt={watch.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="300px"/>
                  <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(5,5,5,.6),transparent 60%)"}}/>
                </Link>
                <div className="p-4">
                  <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.55)"}}>{watch.collection}</div>
                  <Link href={`/collections/${watch.slug}`}>
                    <h3 className="font-bold text-white mb-3 hover:text-[#c9a84c] transition-colors" style={{fontFamily:"var(--font-playfair)"}}>{watch.name}</h3>
                  </Link>
                  <div className="text-lg font-bold mb-4" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(watch.price)}</div>
                  <div className="flex gap-2">
                    <motion.button whileHover={{scale:1.03}} whileTap={{scale:.97}}
                      onClick={()=>addItem(watch)}
                      className="flex-1 py-2.5 text-black text-[10px] font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-1.5"
                      style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                      <FiShoppingCart size={12}/> Add to Cart
                    </motion.button>
                    <button onClick={()=>toggleWish(watch.id)}
                      className="w-10 flex items-center justify-center transition-all duration-300"
                      style={{border:"1px solid rgba(201,168,76,.3)",color:"#e84040"}}>
                      <FiHeart size={14} style={{fill:"#e84040"}}/>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
