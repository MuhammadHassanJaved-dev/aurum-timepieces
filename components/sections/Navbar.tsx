"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiShoppingCart, FiSearch, FiMenu, FiX, FiHeart, FiArrowRight, FiUser, FiLogOut, FiPackage, FiSettings } from "react-icons/fi";
import { useCartStore } from "@/components/store/cartStore";
import { useAuthStore } from "@/components/store/authStore";
import { WATCHES, formatPrice } from "@/lib/data";
import SmartImage from "@/components/ui/SmartImage";

const NAV=[
  {label:"Home",        href:"/"},
  {label:"Collections", href:"/collections"},
  {label:"About",       href:"/about"},
  {label:"Contact",     href:"/contact"},
];

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};

export default function Navbar(){
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [userOpen,    setUserOpen]    = useState(false);
  const [searchQ,     setSearchQ]     = useState("");

  const router     = useRouter();
  const inputRef   = useRef<HTMLInputElement>(null);
  const userRef    = useRef<HTMLDivElement>(null);

  const cartCount  = useCartStore(s=>s.count());
  const wishCount  = useCartStore(s=>s.wishlist.length);
  const { user, isLoggedIn, logout } = useAuthStore();

  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>50);
    window.addEventListener("scroll",fn,{passive:true});
    return()=>window.removeEventListener("scroll",fn);
  },[]);

  // Close user dropdown on outside click
  useEffect(()=>{
    const fn=(e:MouseEvent)=>{ if(userRef.current&&!userRef.current.contains(e.target as Node)) setUserOpen(false); };
    document.addEventListener("mousedown",fn);
    return()=>document.removeEventListener("mousedown",fn);
  },[]);

  const suggestions = searchQ.length>1
    ? WATCHES.filter(w=>
        w.name.toLowerCase().includes(searchQ.toLowerCase())||
        w.collection.toLowerCase().includes(searchQ.toLowerCase())||
        w.description.toLowerCase().includes(searchQ.toLowerCase())
      ).slice(0,5)
    : [];

  const openSearch=()=>{ setSearchOpen(true); setTimeout(()=>inputRef.current?.focus(),100); };
  const closeSearch=()=>{ setSearchOpen(false); setSearchQ(""); };

  const goSearch=(e:React.FormEvent)=>{
    e.preventDefault();
    if(!searchQ.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchQ)}`);
    closeSearch();
  };

  const handleLogout=()=>{ logout(); setUserOpen(false); router.push("/"); };

  return(
    <>
      <motion.nav
        initial={{y:-80,opacity:0}} animate={{y:0,opacity:1}}
        transition={{duration:.9,delay:2.0,ease:[0.23,1,0.32,1]}}
        className="fixed top-0 inset-x-0 z-[900]"
        style={{
          padding:scrolled?"12px 0":"20px 0",
          background:scrolled?"rgba(5,5,5,0.9)":"transparent",
          backdropFilter:scrolled?"blur(24px)":"none",
          borderBottom:scrolled?"1px solid rgba(201,168,76,0.1)":"none",
          transition:"all 0.4s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-xl sm:text-2xl font-bold tracking-[0.28em]" style={{fontFamily:"var(--font-playfair)",...G}}>AURUM</span>
            <span className="text-[8px] tracking-[0.45em] uppercase mt-0.5" style={{color:"rgba(201,168,76,0.4)"}}>Haute Horlogerie</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV.map(l=>(
              <Link key={l.label} href={l.href} className="relative text-[11px] tracking-[0.22em] uppercase group" style={{color:"rgba(255,255,255,0.55)"}}>
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300" style={{background:"#c9a84c"}}/>
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search */}
            <button onClick={openSearch} className="hover:text-[#c9a84c] transition-colors duration-300" style={{color:"rgba(255,255,255,0.55)"}}>
              <FiSearch size={17}/>
            </button>

            {/* Wishlist */}
            <Link href={isLoggedIn?"/wishlist":"/login?redirect=/wishlist"} className="relative hover:text-[#c9a84c] transition-colors duration-300" style={{color:"rgba(255,255,255,0.55)"}}>
              <FiHeart size={17}/>
              {wishCount>0&&<span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-black text-[9px] font-bold flex items-center justify-center" style={{background:"#c9a84c"}}>{wishCount}</span>}
            </Link>

            {/* Cart */}
            <Link href={isLoggedIn?"/cart":"/login?redirect=/cart"} className="relative hover:text-[#c9a84c] transition-colors duration-300" style={{color:"rgba(255,255,255,0.55)"}}>
              <FiShoppingCart size={17}/>
              {cartCount>0&&<span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-black text-[9px] font-bold flex items-center justify-center" style={{background:"#c9a84c"}}>{cartCount}</span>}
            </Link>

            {/* User — desktop */}
            <div ref={userRef} className="hidden md:block relative">
              {isLoggedIn?(
                <button onClick={()=>setUserOpen(p=>!p)}
                  className="flex items-center gap-2 px-3 py-1.5 transition-all duration-300"
                  style={{border:"1px solid rgba(201,168,76,0.25)",color:"rgba(255,255,255,0.7)"}}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold" style={{background:"rgba(201,168,76,0.15)",color:"#c9a84c"}}>
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                  <span className="text-xs tracking-widest uppercase max-w-[80px] truncate" style={{color:"#c9a84c"}}>{user?.firstName}</span>
                </button>
              ):(
                <Link href="/login">
                  <motion.div whileHover={{scale:1.03}} whileTap={{scale:.97}}
                    className="flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.2em] uppercase cursor-pointer"
                    style={{border:"1px solid rgba(201,168,76,0.3)",color:"#c9a84c"}}>
                    <FiUser size={13}/> Sign In
                  </motion.div>
                </Link>
              )}

              {/* User dropdown */}
              <AnimatePresence>
                {userOpen&&isLoggedIn&&(
                  <motion.div
                    initial={{opacity:0,y:8,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:8,scale:.96}}
                    transition={{duration:.2}}
                    className="absolute right-0 top-full mt-2 w-52"
                    style={{background:"rgba(10,10,10,.98)",backdropFilter:"blur(30px)",border:"1px solid rgba(201,168,76,.15)"}}>
                    <div className="p-4" style={{borderBottom:"1px solid rgba(201,168,76,.08)"}}>
                      <div className="text-white text-sm font-semibold">{user?.firstName} {user?.lastName}</div>
                      <div className="text-xs mt-0.5 truncate" style={{color:"rgba(255,255,255,.35)"}}>{user?.email}</div>
                    </div>
                    {[
                      {icon:FiUser,    label:"My Account", href:"/account"},
                      {icon:FiPackage, label:"My Orders",  href:"/account?tab=orders"},
                      {icon:FiHeart,   label:"Wishlist",   href:"/wishlist"},
                      {icon:FiSettings,label:"Settings",   href:"/account?tab=settings"},
                    ].map(item=>(
                      <Link key={item.label} href={item.href} onClick={()=>setUserOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-200 hover:text-[#c9a84c]"
                        style={{color:"rgba(255,255,255,.5)",borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                        <item.icon size={14}/> {item.label}
                      </Link>
                    ))}
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-200"
                      style={{color:"rgba(232,64,64,.7)"}}
                      onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color="#e84040"}
                      onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color="rgba(232,64,64,.7)"}>
                      <FiLogOut size={14}/> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger */}
            <button className="md:hidden hover:text-[#c9a84c] transition-colors duration-300" style={{color:"rgba(255,255,255,0.55)"}} onClick={()=>setMenuOpen(!menuOpen)}>
              <AnimatePresence mode="wait">
                {menuOpen
                  ?<motion.div key="x" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:.2}}><FiX size={22}/></motion.div>
                  :<motion.div key="m" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:.2}}><FiMenu size={22}/></motion.div>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Search overlay ── */}
      <AnimatePresence>
        {searchOpen&&(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 z-[950]"
            style={{background:"rgba(5,5,5,0.97)",backdropFilter:"blur(30px)"}}>
            <button onClick={closeSearch} className="absolute top-6 right-6 text-white/40 hover:text-[#c9a84c] transition-colors z-10">
              <FiX size={24}/>
            </button>
            <div className="max-w-2xl mx-auto px-4 pt-28 sm:pt-36">
              <motion.div initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.1}}>
                <p className="text-[10px] tracking-[0.5em] uppercase mb-6 text-center" style={{color:"rgba(201,168,76,.5)"}}>Search AURUM</p>
                <form onSubmit={goSearch} className="relative">
                  <input ref={inputRef} type="text" value={searchQ} onChange={e=>setSearchQ(e.target.value)}
                    placeholder="Search timepieces, collections…"
                    className="w-full text-xl text-white bg-transparent pb-4 pr-12 outline-none"
                    style={{borderBottom:"2px solid rgba(201,168,76,.3)"}}
                    onFocus={e=>(e.target.style.borderBottomColor="#c9a84c")}
                    onBlur={e=>(e.target.style.borderBottomColor="rgba(201,168,76,.3)")}/>
                  <button type="submit" className="absolute right-0 bottom-4" style={{color:"#c9a84c"}}><FiArrowRight size={22}/></button>
                </form>

                <AnimatePresence>
                  {suggestions.length>0&&(
                    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="mt-6 space-y-2">
                      {suggestions.map(w=>(
                        <button key={w.id} onClick={()=>{router.push(`/collections/${w.slug}`);closeSearch();}}
                          className="w-full flex items-center gap-4 p-3 text-left transition-colors duration-200"
                          style={{border:"1px solid rgba(201,168,76,.08)"}}
                          onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background="rgba(255,255,255,.04)"}
                          onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background="transparent"}>
                          <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden">
                            <SmartImage src={w.image} alt={w.name} fill className="object-cover" sizes="48px"/>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white text-sm font-medium truncate">{w.name}</div>
                            <div className="text-xs truncate" style={{color:"rgba(201,168,76,.6)"}}>{w.collection} · {formatPrice(w.price)}</div>
                          </div>
                          <FiArrowRight size={14} style={{color:"rgba(201,168,76,.4)",flexShrink:0}}/>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {searchQ.length>1&&suggestions.length===0&&(
                  <p className="mt-8 text-center text-sm" style={{color:"rgba(255,255,255,.3)"}}>No results for "{searchQ}"</p>
                )}

                {searchQ.length<2&&(
                  <div className="mt-10">
                    <p className="text-xs tracking-widest uppercase mb-4" style={{color:"rgba(255,255,255,.2)"}}>Popular searches</p>
                    <div className="flex flex-wrap gap-2">
                      {["Classic","Skeleton","Chronograph","Limited Edition","Swiss"].map(t=>(
                        <button key={t} onClick={()=>setSearchQ(t)}
                          className="px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300"
                          style={{border:"1px solid rgba(201,168,76,.2)",color:"rgba(255,255,255,.4)"}}
                          onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="rgba(201,168,76,.1)";(e.currentTarget as HTMLElement).style.color="#c9a84c";}}
                          onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";(e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.4)";}}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile sidebar ── */}
      <AnimatePresence>
        {menuOpen&&(
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
              className="fixed inset-0 z-[895]" style={{background:"rgba(0,0,0,.78)",backdropFilter:"blur(4px)"}}
              onClick={()=>setMenuOpen(false)}/>
            <motion.div
              initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}
              transition={{type:"spring",stiffness:280,damping:28}}
              className="fixed right-0 top-0 h-full w-72 z-[896] flex flex-col"
              style={{background:"#0a0a0a",borderLeft:"1px solid rgba(201,168,76,.1)"}}>
              <div className="p-6" style={{borderBottom:"1px solid rgba(201,168,76,.1)"}}>
                <span className="text-xl font-bold tracking-[0.28em]" style={{fontFamily:"var(--font-playfair)",...G}}>AURUM</span>
                <div className="text-[8px] tracking-[0.45em] uppercase mt-1" style={{color:"rgba(201,168,76,.35)"}}>Haute Horlogerie</div>
              </div>

              {/* User info in mobile menu */}
              {isLoggedIn&&(
                <div className="px-6 py-4" style={{borderBottom:"1px solid rgba(201,168,76,.08)"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{background:"rgba(201,168,76,.12)",border:"1px solid rgba(201,168,76,.25)",color:"#c9a84c"}}>
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{user?.firstName} {user?.lastName}</div>
                      <div className="text-[10px] truncate" style={{color:"rgba(255,255,255,.35)"}}>{user?.email}</div>
                    </div>
                  </div>
                </div>
              )}

              <nav className="flex flex-col p-5 gap-1 flex-1 overflow-y-auto">
                {[...NAV,...(isLoggedIn
                  ?[{label:"My Account",href:"/account"},{label:"Cart",href:"/cart"},{label:"Wishlist",href:"/wishlist"}]
                  :[{label:"Sign In",href:"/login"},{label:"Create Account",href:"/signup"}]
                )].map((l,i)=>(
                  <motion.div key={l.label} initial={{x:40,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:i*.05+.08}}>
                    <Link href={l.href} onClick={()=>setMenuOpen(false)}
                      className="flex items-center gap-3 py-3.5 px-2 text-sm tracking-[0.22em] uppercase transition-colors duration-300"
                      style={{borderBottom:"1px solid rgba(255,255,255,.05)",color:"rgba(255,255,255,.45)"}}
                      onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color="#c9a84c"}
                      onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.45)"}>
                      <span className="text-xs font-mono" style={{color:"rgba(201,168,76,.25)"}}>0{i+1}</span>
                      {l.label}
                    </Link>
                  </motion.div>
                ))}

                {isLoggedIn&&(
                  <motion.div initial={{x:40,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:.5}}>
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-3 py-3.5 px-2 text-sm tracking-[0.22em] uppercase mt-2 transition-colors duration-300"
                      style={{color:"rgba(232,64,64,.6)"}}
                      onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color="#e84040"}
                      onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color="rgba(232,64,64,.6)"}>
                      <FiLogOut size={14}/> Sign Out
                    </button>
                  </motion.div>
                )}
              </nav>
              <div className="p-6" style={{borderTop:"1px solid rgba(201,168,76,.1)"}}>
                <p className="text-[10px] tracking-[0.4em] uppercase" style={{color:"rgba(255,255,255,.18)"}}>Est. 1847 · Geneva</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
