"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiTrash2, FiPlus, FiMinus, FiArrowRight, FiShoppingBag, FiLock } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import AuthGuard from "@/components/ui/AuthGuard";
import { useCartStore } from "@/components/store/cartStore";
import { useAuthStore } from "@/components/store/authStore";
import { formatPrice } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};

function CartContent() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { items, removeItem, updateQty, total, clearCart } = useCartStore();
  const subtotal = total();
  const tax      = Math.round(subtotal * 0.08);
  const grand    = subtotal + tax;

  return (
    <div className="pt-28 pb-20 min-h-screen" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-px w-12" style={{background:"rgba(201,168,76,.5)"}}/>
            <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Your Selection</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>
            Shopping <span style={G}>Cart</span>
          </h1>
          {user && (
            <p className="text-sm mt-2" style={{color:"rgba(255,255,255,.35)"}}>
              Signed in as <span style={{color:"#c9a84c"}}>{user.firstName} {user.lastName}</span>
            </p>
          )}
        </div>

        {items.length === 0 ? (
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center py-24">
            <FiShoppingBag size={48} className="mx-auto mb-6" style={{color:"rgba(201,168,76,.3)"}}/>
            <h2 className="text-2xl font-bold text-white mb-3" style={{fontFamily:"var(--font-playfair)"}}>Your cart is empty</h2>
            <p className="mb-8" style={{color:"rgba(255,255,255,.4)"}}>Discover our exceptional timepieces</p>
            <Link href="/collections">
              <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                className="inline-flex items-center gap-3 px-10 py-4 text-black text-xs font-bold tracking-[0.3em] uppercase cursor-pointer"
                style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                Explore Collection <FiArrowRight size={13}/>
              </motion.div>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map(item=>(
                  <motion.div key={item.id}
                    initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20,height:0}}
                    className="flex gap-4 sm:gap-6 p-4 sm:p-6" style={GLASS}>
                    <Link href={`/collections/${item.slug}`} className="relative w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0 overflow-hidden">
                      <SmartImage src={item.image} alt={item.name} fill className="object-cover" sizes="112px"/>
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="text-[9px] tracking-[0.4em] uppercase mb-1" style={{color:"rgba(201,168,76,.6)"}}>{item.collection}</div>
                      <Link href={`/collections/${item.slug}`}>
                        <h3 className="text-base sm:text-lg font-bold text-white mb-1 hover:text-[#c9a84c] transition-colors truncate" style={{fontFamily:"var(--font-playfair)"}}>{item.name}</h3>
                      </Link>
                      <p className="text-xs mb-3 truncate" style={{color:"rgba(255,255,255,.35)"}}>{item.description}</p>
                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                          <button onClick={()=>updateQty(item.id,item.quantity-1)}
                            className="w-7 h-7 flex items-center justify-center transition-all duration-200"
                            style={{border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}
                            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="rgba(201,168,76,.1)";}}
                            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";}}>
                            <FiMinus size={11}/>
                          </button>
                          <span className="text-white text-sm w-5 text-center font-semibold">{item.quantity}</span>
                          <button onClick={()=>updateQty(item.id,item.quantity+1)}
                            className="w-7 h-7 flex items-center justify-center transition-all duration-200"
                            style={{border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}
                            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="rgba(201,168,76,.1)";}}
                            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";}}>
                            <FiPlus size={11}/>
                          </button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-base" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button onClick={()=>removeItem(item.id)}
                            className="transition-colors duration-200 hover:text-red-400"
                            style={{color:"rgba(255,255,255,.3)"}}>
                            <FiTrash2 size={15}/>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <button onClick={clearCart}
                className="text-xs tracking-widest uppercase transition-colors duration-200 hover:text-red-400"
                style={{color:"rgba(255,255,255,.25)"}}>
                Clear Cart
              </button>
            </div>

            {/* Summary */}
            <div className="h-fit p-6 sm:p-8" style={GLASS}>
              <h2 className="text-xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>Order Summary</h2>
              <div className="space-y-3 mb-6">
                {[
                  {l:"Subtotal",              v:formatPrice(subtotal)},
                  {l:"Shipping",              v:"Complimentary"},
                  {l:"Import Tax (est. 8%)",  v:formatPrice(tax)},
                ].map(r=>(
                  <div key={r.l} className="flex items-center justify-between text-sm">
                    <span style={{color:"rgba(255,255,255,.4)"}}>{r.l}</span>
                    <span className="text-white">{r.v}</span>
                  </div>
                ))}
                <div className="h-px" style={{background:"rgba(201,168,76,.15)"}}/>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold text-white">Total</span>
                  <span className="text-xl font-bold" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(grand)}</span>
                </div>
              </div>

              {/* Signed in notice */}
              <div className="flex items-center gap-2 mb-4 px-3 py-2 text-xs"
                style={{background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.15)"}}>
                <FiLock size={11} style={{color:"#c9a84c",flexShrink:0}}/>
                <span style={{color:"rgba(255,255,255,.5)"}}>
                  Secured for <span style={{color:"#c9a84c"}}>{user?.firstName}</span>
                </span>
              </div>

              <Link href="/checkout">
                <motion.div whileHover={{scale:1.02}} whileTap={{scale:.98}}
                  className="w-full py-4 text-black text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 cursor-pointer"
                  style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                  Proceed to Checkout <FiArrowRight size={13}/>
                </motion.div>
              </Link>
              <Link href="/collections"
                className="block text-center text-xs tracking-widest uppercase mt-4 transition-colors duration-200"
                style={{color:"rgba(255,255,255,.3)"}}>
                Continue Shopping
              </Link>
              <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
                {["Secure","Insured","5yr Warranty"].map(t=>(
                  <span key={t} className="text-[9px] tracking-widest uppercase" style={{color:"rgba(201,168,76,.4)"}}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CartPage() {
  return <AuthGuard><CartContent/></AuthGuard>;
}
