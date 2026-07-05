"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiAlertCircle } from "react-icons/fi";
import { useAuthStore } from "@/components/store/authStore";
import Particles from "@/components/ui/Particles";

const G = {
  background: "linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

/* Stable input — uses defaultValue so it never re-mounts on parent re-render */
const StableInput = ({
  label, type = "text", defaultVal, onChange, onBlur,
  placeholder, err, icon: Icon, right,
}: {
  label: string; type?: string; defaultVal: string;
  onChange: (v: string) => void; onBlur?: () => void;
  placeholder: string; err?: string;
  icon: React.ElementType; right?: React.ReactNode;
}) => (
  <div>
    <label
      className="block mb-2 text-[9px] tracking-[0.45em] uppercase"
      style={{ color: "rgba(201,168,76,.55)" }}
    >{label}</label>
    <div className="relative">
      <Icon
        size={14}
        className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: "rgba(201,168,76,.5)" }}
      />
      <input
        type={type}
        defaultValue={defaultVal}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={type === "password" ? "current-password" : "email"}
        className="w-full pl-11 py-4 text-sm text-white outline-none transition-colors duration-200"
        style={{
          background: "rgba(255,255,255,.03)",
          border: `1px solid ${err ? "rgba(232,64,64,.5)" : "rgba(201,168,76,.2)"}`,
          paddingRight: right ? "2.75rem" : "1rem",
        }}
        onFocus={e => { e.target.style.borderColor = "#c9a84c"; }}
        onBlurCapture={e => {
          if (!err) e.target.style.borderColor = "rgba(201,168,76,.2)";
        }}
      />
      {right && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">{right}</div>
      )}
    </div>
    {err && <p className="mt-1 text-xs" style={{ color: "#e84040" }}>{err}</p>}
  </div>
);

function LoginForm() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const redirect     = searchParams.get("redirect") || "/account";

  // read from store individually — avoids stale closures & re-render loops
  const login      = useAuthStore(s => s.login);
  const isLoggedIn = useAuthStore(s => s.isLoggedIn);
  const storeError = useAuthStore(s => s.error);
  const loading    = useAuthStore(s => s.loading);
  const clearError = useAuthStore(s => s.clearError);

  // local state — NOT synced to store, so no re-render loop
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [touched,  setTouched]  = useState({ email: false, password: false });

  useEffect(() => {
    if (isLoggedIn) router.replace(redirect);
  }, [isLoggedIn, router, redirect]);

  // clear error on unmount only — stable dep array
  useEffect(() => { return () => { clearError(); }; }, []); // eslint-disable-line

  const emailErr    = touched.email    && !email.includes("@")  ? "Enter a valid email" : "";
  const passwordErr = touched.password && password.length < 6   ? "Min 6 characters"   : "";
  const canSubmit   = email.includes("@") && password.length >= 6;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!canSubmit) return;
    await login(email, password);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "#050505" }}
    >
      <Particles count={60} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%,rgba(201,168,76,.07) 0%,transparent 70%)",
          zIndex: 2,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="relative w-full max-w-md mx-4"
        style={{ zIndex: 10 }}
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/">
            <div className="inline-block">
              <div
                className="text-4xl font-bold tracking-[0.35em] mb-1"
                style={{ fontFamily: "var(--font-playfair)", ...G }}
              >AURUM</div>
              <div className="text-[9px] tracking-[0.5em] uppercase" style={{ color: "rgba(201,168,76,.4)" }}>
                Haute Horlogerie
              </div>
            </div>
          </Link>
        </div>

        <div
          className="p-8 sm:p-10"
          style={{
            background: "rgba(255,255,255,.025)",
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(201,168,76,.15)",
          }}
        >
          <h1
            className="text-2xl sm:text-3xl font-bold text-white mb-1"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Welcome <span style={G}>Back</span>
          </h1>
          <p className="text-sm mb-7" style={{ color: "rgba(255,255,255,.4)" }}>
            Sign in to your AURUM account
          </p>

          {/* Store error */}
          <AnimatePresence>
            {storeError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-3 p-3 mb-6 text-sm"
                style={{
                  background: "rgba(232,64,64,.1)",
                  border: "1px solid rgba(232,64,64,.3)",
                  color: "#e84040",
                }}
              >
                <FiAlertCircle size={15} style={{ flexShrink: 0 }} />
                {storeError}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5">
            <StableInput
              icon={FiMail} label="Email Address" type="email"
              defaultVal={email}
              onChange={v => { setEmail(v); clearError(); }}
              onBlur={() => setTouched(p => ({ ...p, email: true }))}
              err={emailErr} placeholder="your@email.com"
            />

            <StableInput
              icon={FiLock} label="Password"
              type={showPw ? "text" : "password"}
              defaultVal={password}
              onChange={v => { setPassword(v); clearError(); }}
              onBlur={() => setTouched(p => ({ ...p, password: true }))}
              err={passwordErr} placeholder="••••••••"
              right={
                <button
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                  style={{ color: "rgba(255,255,255,.3)" }}
                >
                  {showPw ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                </button>
              }
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  className="w-4 h-4 flex items-center justify-center"
                  style={{ border: "1px solid rgba(201,168,76,.3)" }}
                >
                  <div className="w-2 h-2" style={{ background: "#c9a84c" }} />
                </div>
                <span className="text-xs" style={{ color: "rgba(255,255,255,.4)" }}>Remember me</span>
              </label>
              <button
                type="button"
                className="text-xs transition-colors hover:text-white"
                style={{ color: "rgba(201,168,76,.7)" }}
              >
                Forgot password?
              </button>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="w-full py-4 text-black text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)" }}
            >
              {loading
                ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                : <>Sign In <FiArrowRight size={13} /></>
              }
            </motion.button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,.08)" }} />
            <span className="text-xs" style={{ color: "rgba(255,255,255,.25)" }}>or</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,.08)" }} />
          </div>

          <p className="text-center text-sm" style={{ color: "rgba(255,255,255,.35)" }}>
            New to AURUM?{" "}
            <Link
              href={`/signup?redirect=${encodeURIComponent(redirect)}`}
              className="font-semibold transition-colors hover:text-white"
              style={{ color: "#c9a84c" }}
            >
              Create Account
            </Link>
          </p>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs tracking-widest uppercase transition-colors hover:text-[#c9a84c]"
            style={{ color: "rgba(255,255,255,.25)" }}
          >
            ← Back to AURUM
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ background: "#050505" }} />}>
      <LoginForm />
    </Suspense>
  );
}
