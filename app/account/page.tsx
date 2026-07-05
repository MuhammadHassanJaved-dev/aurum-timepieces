"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiUser, FiShoppingBag, FiHeart, FiSettings, FiLogOut, FiEdit2, FiCheck, FiPackage, FiTruck, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { useAuthStore } from "@/components/store/authStore";
import { useCartStore } from "@/components/store/cartStore";
import AuthGuard from "@/components/ui/AuthGuard";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { WATCHES, formatPrice } from "@/lib/data";

const G = { background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" };
const GLASS = { background:"rgba(255,255,255,0.025)", backdropFilter:"blur(20px)", border:"1px solid rgba(201,168,76,0.14)" };

const TABS = [
  { id:"overview",  label:"Overview",  icon:FiUser },
  { id:"orders",    label:"Orders",    icon:FiShoppingBag },
  { id:"wishlist",  label:"Wishlist",  icon:FiHeart },
  { id:"settings",  label:"Settings",  icon:FiSettings },
];

function AccountContent() {
  const router = useRouter();
  const { user, logout, updateProfile } = useAuthStore();
  const { wishlist, items: cartItems, toggleWish, addItem } = useCartStore();
  const wishedWatches = WATCHES.filter(w => wishlist.includes(w.id));

  const [tab, setTab]         = useState("overview");
  const [editing, setEditing] = useState(false);
  const [saved, setSaved]     = useState(false);
  const [profile, setProfile] = useState({
    firstName: user?.firstName || "",
    lastName:  user?.lastName  || "",
    phone:     user?.phone     || "",
    address:   user?.address   || "",
    city:      user?.city      || "",
    country:   user?.country   || "Switzerland",
  });

  const handleLogout = () => { logout(); router.push("/"); };

  const handleSave = () => {
    updateProfile(profile);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const upd = (k: keyof typeof profile, v: string) => setProfile(p => ({ ...p, [k]: v }));

  const INP = "w-full px-4 py-3 text-sm text-white outline-none transition-all duration-300";
  const INP_S = { background:"rgba(255,255,255,.04)", border:"1px solid rgba(201,168,76,.2)" };

  const MOCK_ORDERS = user?.orders?.length ? user.orders : [
    { id:"ORD-1847-001", date:"15 June 2025",    status:"Delivered", total:24800, items:[{ name:"Royal Chronograph I", price:24800, qty:1, image:WATCHES[0].image }] },
    { id:"ORD-1847-002", date:"02 February 2026", status:"Shipped",   total:38500, items:[{ name:"Midnight Skeleton",   price:38500, qty:1, image:WATCHES[1].image }] },
  ];

  const statusIcon  = { Processing:FiPackage, Shipped:FiTruck, Delivered:FiCheckCircle };
  const statusColor = { Processing:"rgba(245,158,11,1)", Shipped:"rgba(59,130,246,1)", Delivered:"rgba(34,197,94,1)" };

  return (
    <div className="pt-24 pb-20 min-h-screen" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-4 mb-1">
              <div className="h-px w-10" style={{background:"rgba(201,168,76,.5)"}}/>
              <span className="text-[10px] tracking-[0.55em] uppercase" style={{color:"#c9a84c"}}>Member Portal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>
              Hello, <span style={G}>{user?.firstName}</span>
            </h1>
            <p className="text-sm mt-1" style={{color:"rgba(255,255,255,.35)"}}>Member since {new Date(user?.createdAt || "").getFullYear() || "2025"}</p>
          </div>
          <button onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase transition-all duration-300"
            style={{border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.4)"}}
            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor="rgba(232,64,64,.4)";(e.currentTarget as HTMLElement).style.color="#e84040";}}
            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,.1)";(e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.4)";}}>
            <FiLogOut size={13}/> Sign Out
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="p-2" style={GLASS}>
              {/* Avatar */}
              <div className="p-4 mb-2" style={{borderBottom:"1px solid rgba(201,168,76,.08)"}}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3 text-xl font-bold" style={{background:"rgba(201,168,76,.12)",border:"2px solid rgba(201,168,76,.3)",color:"#c9a84c",fontFamily:"var(--font-playfair)"}}>
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
                <div className="text-white text-sm font-semibold">{user?.firstName} {user?.lastName}</div>
                <div className="text-xs" style={{color:"rgba(255,255,255,.35)"}}>{user?.email}</div>
              </div>
              {/* Tabs */}
              <nav className="space-y-1">
                {TABS.map(t=>(
                  <button key={t.id} onClick={()=>setTab(t.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-left transition-all duration-200"
                    style={{
                      background: tab===t.id ? "rgba(201,168,76,.1)" : "transparent",
                      color: tab===t.id ? "#c9a84c" : "rgba(255,255,255,.45)",
                      borderLeft: tab===t.id ? "2px solid #c9a84c" : "2px solid transparent",
                    }}>
                    <t.icon size={15}/> {t.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">

              {/* ── Overview ── */}
              {tab==="overview" && (
                <motion.div key="overview" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="space-y-6">
                  {/* Stats row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      {label:"Orders Placed",   value: MOCK_ORDERS.length },
                      {label:"Wishlist Items",   value: wishedWatches.length },
                      {label:"Cart Items",       value: cartItems.reduce((s,i)=>s+i.quantity,0) },
                    ].map(s=>(
                      <div key={s.label} className="p-5 text-center" style={GLASS}>
                        <div className="text-3xl font-bold mb-1" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{s.value}</div>
                        <div className="text-xs tracking-widest uppercase" style={{color:"rgba(255,255,255,.35)"}}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Recent orders */}
                  <div style={GLASS}>
                    <div className="px-6 py-4 flex items-center justify-between" style={{borderBottom:"1px solid rgba(201,168,76,.08)"}}>
                      <h3 className="font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>Recent Orders</h3>
                      <button onClick={()=>setTab("orders")} className="text-xs tracking-widest uppercase" style={{color:"#c9a84c"}}>View All</button>
                    </div>
                    {MOCK_ORDERS.slice(0,2).map(order=>{
                      const StatusIcon = statusIcon[order.status as keyof typeof statusIcon];
                      return (
                        <div key={order.id} className="px-6 py-4 flex items-center gap-4" style={{borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                          <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden">
                            <SmartImage src={order.items[0].image} alt={order.items[0].name} fill className="object-cover" sizes="48px"/>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white text-sm font-medium truncate">{order.items[0].name}</div>
                            <div className="text-xs" style={{color:"rgba(255,255,255,.35)"}}>{order.id} · {order.date}</div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <StatusIcon size={13} style={{color:statusColor[order.status as keyof typeof statusColor]}}/>
                            <span className="text-xs" style={{color:statusColor[order.status as keyof typeof statusColor]}}>{order.status}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick actions */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Link href="/collections">
                      <div className="p-5 flex items-center justify-between group cursor-pointer transition-all duration-300" style={{...GLASS,}} onMouseEnter={e=>(e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,.35)"} onMouseLeave={e=>(e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,.14)"}>
                        <div>
                          <div className="text-white text-sm font-semibold mb-1">Browse Collection</div>
                          <div className="text-xs" style={{color:"rgba(255,255,255,.35)"}}>Discover new timepieces</div>
                        </div>
                        <FiArrowRight size={18} style={{color:"#c9a84c"}} className="group-hover:translate-x-1 transition-transform"/>
                      </div>
                    </Link>
                    <Link href="/cart">
                      <div className="p-5 flex items-center justify-between group cursor-pointer transition-all duration-300" style={GLASS} onMouseEnter={e=>(e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,.35)"} onMouseLeave={e=>(e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,.14)"}>
                        <div>
                          <div className="text-white text-sm font-semibold mb-1">View Cart</div>
                          <div className="text-xs" style={{color:"rgba(255,255,255,.35)"}}>{cartItems.length > 0 ? `${cartItems.length} item(s) waiting` : "Your cart is empty"}</div>
                        </div>
                        <FiArrowRight size={18} style={{color:"#c9a84c"}} className="group-hover:translate-x-1 transition-transform"/>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}

              {/* ── Orders ── */}
              {tab==="orders" && (
                <motion.div key="orders" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="space-y-4">
                  <h2 className="text-2xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>Order <span style={G}>History</span></h2>
                  {MOCK_ORDERS.map(order=>{
                    const StatusIcon = statusIcon[order.status as keyof typeof statusIcon];
                    const sColor = statusColor[order.status as keyof typeof statusColor];
                    return (
                      <div key={order.id} style={GLASS}>
                        <div className="px-6 py-4 flex items-center justify-between" style={{borderBottom:"1px solid rgba(201,168,76,.08)"}}>
                          <div>
                            <div className="text-white text-sm font-semibold">{order.id}</div>
                            <div className="text-xs" style={{color:"rgba(255,255,255,.35)"}}>{order.date}</div>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5" style={{background:`${sColor}18`,border:`1px solid ${sColor}50`}}>
                            <StatusIcon size={12} style={{color:sColor}}/>
                            <span className="text-xs font-medium" style={{color:sColor}}>{order.status}</span>
                          </div>
                        </div>
                        {order.items.map((item,i)=>(
                          <div key={i} className="px-6 py-4 flex items-center gap-4">
                            <div className="relative w-16 h-16 flex-shrink-0 overflow-hidden"><SmartImage src={item.image} alt={item.name} fill className="object-cover" sizes="64px"/></div>
                            <div className="flex-1">
                              <div className="text-white text-sm font-medium">{item.name}</div>
                              <div className="text-xs mt-1" style={{color:"rgba(255,255,255,.35)"}}>Qty: {item.qty}</div>
                            </div>
                            <div className="text-sm font-bold" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(item.price)}</div>
                          </div>
                        ))}
                        <div className="px-6 py-3 flex items-center justify-between" style={{borderTop:"1px solid rgba(255,255,255,.04)",background:"rgba(255,255,255,.015)"}}>
                          <span className="text-xs" style={{color:"rgba(255,255,255,.3)"}}>Order Total</span>
                          <span className="font-bold" style={{fontFamily:"var(--font-playfair)",color:"#c9a84c"}}>{formatPrice(order.total)}</span>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {/* ── Wishlist ── */}
              {tab==="wishlist" && (
                <motion.div key="wishlist" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
                  <h2 className="text-2xl font-bold text-white mb-6" style={{fontFamily:"var(--font-playfair)"}}>My <span style={G}>Wishlist</span></h2>
                  {wishedWatches.length===0 ? (
                    <div className="text-center py-16" style={GLASS}>
                      <FiHeart size={36} className="mx-auto mb-4" style={{color:"rgba(201,168,76,.3)"}}/>
                      <p className="text-white mb-2">No saved pieces yet</p>
                      <p className="text-sm mb-6" style={{color:"rgba(255,255,255,.35)"}}>Click the heart icon on any watch to save it</p>
                      <Link href="/collections">
                        <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}} className="inline-flex items-center gap-2 px-6 py-3 text-black text-xs font-bold tracking-widest uppercase cursor-pointer" style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                          Browse Watches <FiArrowRight size={12}/>
                        </motion.div>
                      </Link>
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {wishedWatches.map(w=>(
                        <div key={w.id} className="flex gap-4 p-4 transition-all duration-300" style={GLASS}>
                          <Link href={`/collections/${w.slug}`} className="relative w-20 h-20 flex-shrink-0 overflow-hidden">
                            <SmartImage src={w.image} alt={w.name} fill className="object-cover" sizes="80px"/>
                          </Link>
                          <div className="flex-1 min-w-0">
                            <div className="text-[9px] tracking-widest uppercase mb-0.5" style={{color:"rgba(201,168,76,.5)"}}>{w.collection}</div>
                            <Link href={`/collections/${w.slug}`}><div className="text-white text-sm font-semibold hover:text-[#c9a84c] transition-colors truncate" style={{fontFamily:"var(--font-playfair)"}}>{w.name}</div></Link>
                            <div className="text-sm font-bold mt-1" style={{color:"#c9a84c"}}>{formatPrice(w.price)}</div>
                            <div className="flex gap-2 mt-3">
                              <button onClick={()=>addItem(w)} className="flex-1 py-1.5 text-black text-[10px] font-bold tracking-widest uppercase" style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>Add to Cart</button>
                              <button onClick={()=>toggleWish(w.id)} className="px-3 text-xs transition-colors hover:text-red-400" style={{border:"1px solid rgba(201,168,76,.2)",color:"rgba(255,255,255,.4)"}}>Remove</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── Settings ── */}
              {tab==="settings" && (
                <motion.div key="settings" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white" style={{fontFamily:"var(--font-playfair)"}}>Profile <span style={G}>Settings</span></h2>
                    {!editing ? (
                      <button onClick={()=>setEditing(true)} className="flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300" style={{border:"1px solid rgba(201,168,76,.3)",color:"#c9a84c"}}>
                        <FiEdit2 size={12}/> Edit
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={()=>setEditing(false)} className="px-4 py-2 text-xs tracking-widest uppercase" style={{border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.4)"}}>Cancel</button>
                        <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 text-black text-xs font-bold tracking-widest uppercase" style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                          <FiCheck size={12}/> Save
                        </button>
                      </div>
                    )}
                  </div>

                  <AnimatePresence>
                    {saved && (
                      <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                        className="flex items-center gap-2 px-4 py-3 mb-4 text-sm"
                        style={{background:"rgba(34,197,94,.1)",border:"1px solid rgba(34,197,94,.3)",color:"#22c55e"}}>
                        <FiCheck size={14}/> Profile updated successfully
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="p-6 sm:p-8 space-y-5" style={GLASS}>
                    {/* Email (readonly) */}
                    <div>
                      <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.4)"}}>Email Address</label>
                      <div className="px-4 py-3.5 text-sm" style={{background:"rgba(255,255,255,.015)",border:"1px solid rgba(255,255,255,.06)",color:"rgba(255,255,255,.4)"}}>
                        {user?.email}
                        <span className="ml-2 text-[9px] tracking-widest uppercase" style={{color:"rgba(201,168,76,.4)"}}>Verified</span>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {[{k:"firstName",l:"First Name",ph:"Alexandre"},{k:"lastName",l:"Last Name",ph:"Marchand"}].map(f=>(
                        <div key={f.k}>
                          <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.55)"}}>{f.l}</label>
                          <input value={profile[f.k as keyof typeof profile]} onChange={e=>upd(f.k as keyof typeof profile,e.target.value)}
                            disabled={!editing} placeholder={f.ph}
                            className={INP} style={{...INP_S,opacity:editing?1:.6}}
                            onFocus={e=>{if(editing)e.target.style.borderColor="#c9a84c";}}
                            onBlur={e=>{e.target.style.borderColor="rgba(201,168,76,.2)";}}/>
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.55)"}}>Phone</label>
                      <input value={profile.phone} onChange={e=>upd("phone",e.target.value)} disabled={!editing} placeholder="+1 555 000 0000"
                        className={INP} style={{...INP_S,opacity:editing?1:.6}}
                        onFocus={e=>{if(editing)e.target.style.borderColor="#c9a84c";}} onBlur={e=>{e.target.style.borderColor="rgba(201,168,76,.2)";}}/>
                    </div>

                    <div>
                      <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.55)"}}>Shipping Address</label>
                      <input value={profile.address} onChange={e=>upd("address",e.target.value)} disabled={!editing} placeholder="123 Luxury Avenue"
                        className={INP} style={{...INP_S,opacity:editing?1:.6}}
                        onFocus={e=>{if(editing)e.target.style.borderColor="#c9a84c";}} onBlur={e=>{e.target.style.borderColor="rgba(201,168,76,.2)";}}/>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {[{k:"city",l:"City",ph:"Geneva"},{k:"country",l:"Country",ph:"Switzerland"}].map(f=>(
                        <div key={f.k}>
                          <label className="text-[9px] tracking-[0.45em] uppercase block mb-2" style={{color:"rgba(201,168,76,.55)"}}>{f.l}</label>
                          <input value={profile[f.k as keyof typeof profile]} onChange={e=>upd(f.k as keyof typeof profile,e.target.value)}
                            disabled={!editing} placeholder={f.ph}
                            className={INP} style={{...INP_S,opacity:editing?1:.6}}
                            onFocus={e=>{if(editing)e.target.style.borderColor="#c9a84c";}} onBlur={e=>{e.target.style.borderColor="rgba(201,168,76,.2)";}}/>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Danger zone */}
                  <div className="mt-6 p-6" style={{...GLASS,borderColor:"rgba(232,64,64,.15)"}}>
                    <h3 className="text-sm font-semibold text-white mb-3">Danger Zone</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm" style={{color:"rgba(255,255,255,.5)"}}>Sign out of your account</div>
                        <div className="text-xs mt-0.5" style={{color:"rgba(255,255,255,.25)"}}>You will need to sign in again</div>
                      </div>
                      <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300"
                        style={{border:"1px solid rgba(232,64,64,.3)",color:"#e84040"}}>
                        <FiLogOut size={12}/> Sign Out
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return <AuthGuard><AccountContent /></AuthGuard>;
}
