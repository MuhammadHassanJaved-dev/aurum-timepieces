"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FiCheck, FiLock, FiArrowRight, FiArrowLeft, FiShield, FiTruck } from "react-icons/fi";
import SmartImage from "@/components/ui/SmartImage";
import AuthGuard from "@/components/ui/AuthGuard";
import { useCartStore } from "@/components/store/cartStore";
import { useAuthStore } from "@/components/store/authStore";
import { formatPrice } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};
const GLASS={background:"rgba(255,255,255,0.025)",backdropFilter:"blur(20px)",border:"1px solid rgba(201,168,76,0.14)"};
const INP="w-full px-4 py-3.5 text-sm text-white outline-none transition-all duration-300";
const IS={background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.18)"};

function Inp({label,children,...props}:{label:string;children?:React.ReactNode}&React.InputHTMLAttributes<HTMLInputElement>){
  return(
    <div>
      <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>{label}</label>
      <input {...props} className={INP} style={IS}
        onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
        onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
      {children}
    </div>
  );
}

const STEPS=["Shipping","Payment","Review","Confirmed"];
const STEP_DESC=["Delivery details","Card information","Final check","Order placed"];

function CheckoutContent(){
  const { user } = useAuthStore();
  const { items, total, clearCart } = useCartStore();
  const [step,setStep]=useState(0);
  const [loading,setLoading]=useState(false);
  const [orderId]=useState(`ORD-${Math.floor(Math.random()*9000+1000)}`);

  const [ship,setShip]=useState({
    firstName: user?.firstName||"",
    lastName:  user?.lastName||"",
    email:     user?.email||"",
    phone:     user?.phone||"",
    address:   user?.address||"",
    city:      user?.city||"",
    state:     "",
    zip:       "",
    country:   user?.country||"Switzerland",
  });

  const [pay,setPay]=useState({cardName:"",cardNum:"",expiry:"",cvv:""});

  const sub   = total();
  const tax   = Math.round(sub*0.08);
  const grand = sub+tax;

  const updS=(k:keyof typeof ship,v:string)=>setShip(p=>({...p,[k]:v}));
  const updP=(k:keyof typeof pay, v:string)=>setPay(p=>({...p,[k]:v}));

  const next=async()=>{
    if(step===2){
      setLoading(true);
      await new Promise(r=>setTimeout(r,2200));
      clearCart();
      setLoading(false);
      setStep(3);
    } else {
      setStep(s=>s+1);
    }
  };

  const stepValid=[
    ship.firstName && ship.lastName && ship.email.includes("@") && ship.address,
    pay.cardName && pay.cardNum.replace(/\s/g,"").length>=16 && pay.expiry && pay.cvv,
    true,
  ];

  return(
    <div className="pt-24 pb-20 min-h-screen" style={{background:"#050505"}}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header + Stepper */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>
            {step===3 ? <><span style={G}>Order Confirmed!</span></> : "Secure Checkout"}
          </h1>
          {step<3&&(
            <div className="flex items-start gap-0 overflow-x-auto pb-2">
              {STEPS.slice(0,3).map((s,i)=>(
                <div key={s} className="flex items-center flex-shrink-0">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-400"
                      style={i<step?{background:"#c9a84c",color:"#050505"}:i===step?{background:"rgba(201,168,76,.15)",border:"2px solid #c9a84c",color:"#c9a84c"}:{background:"rgba(255,255,255,.06)",color:"rgba(255,255,255,.3)"}}>
                      {i<step?<FiCheck size={13}/>:i+1}
                    </div>
                    <div className="text-[9px] tracking-widest uppercase mt-1.5 whitespace-nowrap"
                      style={{color:i===step?"#c9a84c":"rgba(255,255,255,.3)"}}>{s}</div>
                    <div className="text-[8px] mt-0.5 whitespace-nowrap hidden sm:block"
                      style={{color:"rgba(255,255,255,.2)"}}>{STEP_DESC[i]}</div>
                  </div>
                  {i<2&&<div className="w-12 sm:w-20 h-px mx-2 mb-5" style={{background:i<step?"rgba(201,168,76,.5)":"rgba(255,255,255,.08)"}}/>}
                </div>
              ))}
            </div>
          )}
        </div>

        {step<3?(
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form area */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">

                {/* Step 0 — Shipping */}
                {step===0&&(
                  <motion.div key="ship" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="p-6 sm:p-8 space-y-5" style={GLASS}>
                    <div className="flex items-center gap-3 mb-2">
                      <FiTruck size={18} style={{color:"#c9a84c"}}/>
                      <h2 className="text-xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>Shipping Information</h2>
                    </div>

                    {/* Pre-filled notice */}
                    {(ship.firstName||ship.address)&&(
                      <div className="flex items-center gap-2 px-3 py-2 text-xs" style={{background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.2)"}}>
                        <FiCheck size={11} style={{color:"#c9a84c"}}/>
                        <span style={{color:"rgba(255,255,255,.5)"}}>Pre-filled from your account. Update if needed.</span>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Inp label="First Name" value={ship.firstName} onChange={e=>updS("firstName",e.target.value)} placeholder="Alexandre"/>
                      <Inp label="Last Name"  value={ship.lastName}  onChange={e=>updS("lastName",e.target.value)}  placeholder="Marchand"/>
                    </div>
                    <Inp label="Email Address" type="email" value={ship.email} onChange={e=>updS("email",e.target.value)} placeholder="your@email.com"/>
                    <Inp label="Phone Number" type="tel"   value={ship.phone} onChange={e=>updS("phone",e.target.value)} placeholder="+1 555 000 0000"/>
                    <Inp label="Street Address" value={ship.address} onChange={e=>updS("address",e.target.value)} placeholder="12 Rue du Rhône"/>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <Inp label="City"  value={ship.city}  onChange={e=>updS("city",e.target.value)}  placeholder="Geneva"/>
                      <Inp label="State" value={ship.state} onChange={e=>updS("state",e.target.value)} placeholder="GE"/>
                      <Inp label="ZIP"   value={ship.zip}   onChange={e=>updS("zip",e.target.value)}   placeholder="1204"/>
                    </div>
                    <div>
                      <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Country</label>
                      <select value={ship.country} onChange={e=>updS("country",e.target.value)}
                        className="w-full px-4 py-3.5 text-sm text-white outline-none transition-all duration-300"
                        style={IS}
                        onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                        onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}>
                        {["Switzerland","United States","United Kingdom","France","Germany","UAE","Japan","Singapore","Italy","Australia"].map(c=>(
                          <option key={c} value={c} style={{background:"#111"}}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* Step 1 — Payment */}
                {step===1&&(
                  <motion.div key="pay" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="p-6 sm:p-8 space-y-5" style={GLASS}>
                    <div className="flex items-center gap-3 mb-2">
                      <FiShield size={18} style={{color:"#c9a84c"}}/>
                      <h2 className="text-xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>Payment Details</h2>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 text-xs" style={{background:"rgba(34,197,94,.06)",border:"1px solid rgba(34,197,94,.2)"}}>
                      <FiLock size={11} style={{color:"#22c55e"}}/>
                      <span style={{color:"rgba(255,255,255,.5)"}}>256-bit SSL encryption · PCI DSS Level 1 compliant</span>
                    </div>

                    <Inp label="Cardholder Name" value={pay.cardName} onChange={e=>updP("cardName",e.target.value)} placeholder="Alexandre Marchand"/>
                    <div>
                      <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Card Number</label>
                      <input
                        value={pay.cardNum}
                        onChange={e=>updP("cardNum",e.target.value.replace(/\D/g,"").replace(/(.{4})/g,"$1 ").trim().slice(0,19))}
                        placeholder="4242 4242 4242 4242" maxLength={19}
                        className={INP} style={IS}
                        onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                        onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>Expiry</label>
                        <input value={pay.expiry}
                          onChange={e=>updP("expiry",e.target.value.replace(/\D/g,"").replace(/^(\d{2})(\d)/,"$1/$2").slice(0,5))}
                          placeholder="MM / YY" maxLength={5}
                          className={INP} style={IS}
                          onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                          onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                      </div>
                      <div>
                        <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.5)"}}>CVV</label>
                        <input value={pay.cvv}
                          onChange={e=>updP("cvv",e.target.value.replace(/\D/g,"").slice(0,4))}
                          placeholder="•••" type="password" maxLength={4}
                          className={INP} style={IS}
                          onFocus={e=>(e.target.style.borderColor="rgba(201,168,76,.55)")}
                          onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.18)")}/>
                      </div>
                    </div>
                    {/* Card type chips */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {["Visa","Mastercard","Amex","UnionPay"].map(c=>(
                        <div key={c} className="px-3 py-1 text-[10px] tracking-widest uppercase" style={{border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.3)"}}>{c}</div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2 — Review */}
                {step===2&&(
                  <motion.div key="review" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} className="p-6 sm:p-8" style={GLASS}>
                    <h2 className="text-xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>Review Your Order</h2>

                    {/* Items */}
                    <div className="space-y-4 mb-6">
                      {items.map(item=>(
                        <div key={item.id} className="flex gap-4 pb-4" style={{borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                          <div className="relative w-16 h-16 flex-shrink-0 overflow-hidden">
                            <SmartImage src={item.image} alt={item.name} fill className="object-cover" sizes="64px"/>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white text-sm font-semibold truncate">{item.name}</div>
                            <div className="text-xs mt-0.5" style={{color:"rgba(255,255,255,.35)"}}>{item.collection} · Qty: {item.quantity}</div>
                          </div>
                          <div className="text-sm font-bold flex-shrink-0" style={{color:"#c9a84c"}}>{formatPrice(item.price*item.quantity)}</div>
                        </div>
                      ))}
                    </div>

                    {/* Addresses summary */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4" style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(201,168,76,.1)"}}>
                        <div className="text-[9px] tracking-widest uppercase mb-2" style={{color:"rgba(201,168,76,.5)"}}>Ship To</div>
                        <p className="text-sm leading-relaxed" style={{color:"rgba(255,255,255,.6)"}}>
                          {ship.firstName} {ship.lastName}<br/>
                          {ship.address}<br/>
                          {ship.city}{ship.state?`, ${ship.state}`:""} {ship.zip}<br/>
                          {ship.country}
                        </p>
                      </div>
                      <div className="p-4" style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(201,168,76,.1)"}}>
                        <div className="text-[9px] tracking-widest uppercase mb-2" style={{color:"rgba(201,168,76,.5)"}}>Payment</div>
                        <p className="text-sm leading-relaxed" style={{color:"rgba(255,255,255,.6)"}}>
                          {pay.cardName}<br/>
                          •••• •••• •••• {pay.cardNum.replace(/\s/g,"").slice(-4)}<br/>
                          Exp: {pay.expiry}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Nav buttons */}
              <div className="flex items-center justify-between mt-5">
                {step>0?(
                  <button onClick={()=>setStep(s=>s-1)}
                    className="flex items-center gap-2 text-xs tracking-widest uppercase transition-colors hover:text-[#c9a84c]"
                    style={{color:"rgba(255,255,255,.4)"}}>
                    <FiArrowLeft size={14}/> Back
                  </button>
                ):<div/>}

                <motion.button onClick={next} disabled={loading||!stepValid[step]}
                  whileHover={{scale:(loading||!stepValid[step])?1:1.02}}
                  whileTap={{scale:(loading||!stepValid[step])?1:.98}}
                  className="flex items-center gap-2 py-4 px-10 text-black text-xs font-bold tracking-[0.3em] uppercase disabled:opacity-50"
                  style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)"}}>
                  {loading
                    ?<div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"/>
                    :step===2 ? <>Place Order <FiArrowRight size={13}/></> : <>Continue <FiArrowRight size={13}/></>
                  }
                </motion.button>
              </div>
            </div>

            {/* Order summary sidebar */}
            <div>
              <div className="p-6 sm:p-8 sticky top-28" style={GLASS}>
                <h3 className="text-lg font-bold text-white mb-5" style={{fontFamily:"var(--font-playfair)"}}>Order Summary</h3>
                <div className="space-y-3 mb-5">
                  {items.map(item=>(
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden">
                        <SmartImage src={item.image} alt={item.name} fill className="object-cover" sizes="48px"/>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-xs font-medium truncate">{item.name}</div>
                        <div className="text-[10px]" style={{color:"rgba(255,255,255,.35)"}}>×{item.quantity}</div>
                      </div>
                      <div className="text-xs font-bold flex-shrink-0" style={{color:"#c9a84c"}}>{formatPrice(item.price*item.quantity)}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 pt-4" style={{borderTop:"1px solid rgba(201,168,76,.12)"}}>
                  <div className="flex justify-between text-sm"><span style={{color:"rgba(255,255,255,.4)"}}>Subtotal</span><span className="text-white">{formatPrice(sub)}</span></div>
                  <div className="flex justify-between text-sm"><span style={{color:"rgba(255,255,255,.4)"}}>Shipping</span><span className="text-white">Complimentary</span></div>
                  <div className="flex justify-between text-sm"><span style={{color:"rgba(255,255,255,.4)"}}>Tax</span><span className="text-white">{formatPrice(tax)}</span></div>
                  <div className="flex justify-between pt-3" style={{borderTop:"1px solid rgba(201,168,76,.12)"}}>
                    <span className="font-semibold text-white">Total</span>
                    <span className="text-xl font-bold" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(grand)}</span>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-2 text-xs" style={{color:"rgba(255,255,255,.3)"}}>
                  <FiLock size={11} style={{color:"rgba(201,168,76,.5)"}}/>
                  Secured checkout for {user?.firstName}
                </div>
              </div>
            </div>
          </div>
        ):(
          /* Confirmation screen */
          <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} className="max-w-2xl mx-auto text-center p-10 sm:p-14" style={GLASS}>
            <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:200,delay:.2}}
              className="w-20 h-20 mx-auto mb-8 flex items-center justify-center"
              style={{background:"rgba(201,168,76,.1)",border:"2px solid #c9a84c"}}>
              <FiCheck size={36} style={{color:"#c9a84c"}}/>
            </motion.div>
            <div className="text-[10px] tracking-[0.5em] uppercase mb-3" style={{color:"rgba(201,168,76,.6)"}}>Order Reference</div>
            <div className="text-xl font-bold mb-4" style={{color:"#c9a84c",fontFamily:"var(--font-playfair)"}}>{orderId}</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{fontFamily:"var(--font-playfair)"}}>
              Order <span style={G}>Confirmed</span>
            </h2>
            <p className="text-lg italic mb-2" style={{fontFamily:"var(--font-cormorant)",color:"rgba(255,255,255,.55)"}}>
              Thank you, {ship.firstName}. Your timepiece is being prepared with the utmost care.
            </p>
            <p className="text-sm mb-8" style={{color:"rgba(255,255,255,.35)"}}>
              A confirmation has been sent to <span style={{color:"#c9a84c"}}>{ship.email}</span>.<br/>
              Dispatched within 2–3 business days via insured courier.
            </p>
            <div className="p-5 mb-8 text-left" style={{background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.2)"}}>
              <div className="text-[9px] tracking-widest uppercase mb-2" style={{color:"rgba(201,168,76,.6)"}}>Delivery Address</div>
              <p className="text-sm" style={{color:"rgba(255,255,255,.55)"}}>
                {ship.firstName} {ship.lastName}<br/>
                {ship.address}, {ship.city}{ship.state?` ${ship.state}`:""}<br/>
                {ship.country}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/account?tab=orders">
                <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                  className="inline-flex items-center gap-2 px-8 py-4 text-black text-xs font-bold tracking-[0.3em] uppercase cursor-pointer"
                  style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                  View My Orders
                </motion.div>
              </Link>
              <Link href="/collections">
                <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                  className="inline-flex items-center gap-2 px-8 py-4 text-xs tracking-[0.3em] uppercase cursor-pointer transition-all duration-300"
                  style={{border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}>
                  Continue Shopping
                </motion.div>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function CheckoutPage(){
  return <AuthGuard><CheckoutContent/></AuthGuard>;
}
