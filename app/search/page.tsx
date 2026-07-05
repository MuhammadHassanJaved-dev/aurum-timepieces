"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiArrowRight } from "react-icons/fi";
import WatchCard from "@/components/ui/WatchCard";
import { WATCHES } from "@/lib/data";

const G={background:"linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"};

function SearchResults() {
  const params  = useSearchParams();
  const router  = useRouter();
  const q       = params.get("q") || "";
  const [input, setInput] = useState(q);

  const results = q.length > 0
    ? WATCHES.filter(w =>
        w.name.toLowerCase().includes(q.toLowerCase()) ||
        w.collection.toLowerCase().includes(q.toLowerCase()) ||
        w.description.toLowerCase().includes(q.toLowerCase()) ||
        w.longDescription.toLowerCase().includes(q.toLowerCase())
      )
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) router.push(`/search?q=${encodeURIComponent(input)}`);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen" style={{background:"#050505"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search box */}
        <div className="max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center" style={{fontFamily:"var(--font-playfair)"}}>
            Search <span style={G}>Timepieces</span>
          </h1>
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text" value={input} onChange={e=>setInput(e.target.value)}
              placeholder="Search by name, collection, feature…"
              className="w-full px-6 py-4 text-white outline-none text-base pr-14"
              style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(201,168,76,.25)",borderRadius:0}}
              onFocus={e=>(e.target.style.borderColor="#c9a84c")}
              onBlur={e=>(e.target.style.borderColor="rgba(201,168,76,.25)")}
              autoFocus
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2" style={{color:"#c9a84c"}}>
              <FiArrowRight size={20}/>
            </button>
          </form>
          <div className="flex flex-wrap gap-2 mt-4">
            {["Classic","Skeleton","Limited Edition","Chronograph","Swiss"].map(t=>(
              <button key={t} onClick={()=>{setInput(t);router.push(`/search?q=${t}`);}}
                className="px-3 py-1.5 text-[10px] tracking-widest uppercase transition-all duration-200"
                style={{border:"1px solid rgba(201,168,76,.2)",color:"rgba(255,255,255,.4)"}}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {q && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <FiSearch size={15} style={{color:"rgba(201,168,76,.6)"}}/>
              <p className="text-sm" style={{color:"rgba(255,255,255,.4)"}}>
                <span style={{color:"#c9a84c"}}>{results.length}</span> result{results.length!==1?"s":""} for "<span className="text-white">{q}</span>"
              </p>
            </div>
            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((w,i)=><WatchCard key={w.id} watch={w} index={i}/>)}
              </div>
            ) : (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-center py-20">
                <p className="text-4xl mb-4">🔍</p>
                <h2 className="text-2xl font-bold text-white mb-3" style={{fontFamily:"var(--font-playfair)"}}>No results found</h2>
                <p className="mb-8" style={{color:"rgba(255,255,255,.4)"}}>Try a different search term or browse our collections</p>
                <a href="/collections" className="inline-flex items-center gap-2 px-8 py-4 text-black text-xs font-bold tracking-widest uppercase" style={{background:"linear-gradient(135deg,#c9a84c,#e4c46a)"}}>
                  Browse All <FiArrowRight size={13}/>
                </a>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div className="min-h-screen pt-28" style={{background:"#050505"}}/>}><SearchResults/></Suspense>;
}
