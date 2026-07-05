"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FiUser, FiMail, FiLock, FiPhone,
  FiEye, FiEyeOff, FiArrowRight,
  FiAlertCircle, FiCheck,
} from "react-icons/fi";
import { useAuthStore } from "@/components/store/authStore";
import Particles from "@/components/ui/Particles";

const G = {
  background: "linear-gradient(135deg,#c9a84c,#e4c46a,#a07820)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const PERKS = [
  "Early access to Limited Edition releases",
  "Complimentary servicing on first timepiece",
  "Dedicated personal advisor",
  "Exclusive collector events & atelier visits",
  "Priority bespoke commission requests",
];

/* ─── isolated input — never re-mounts ─── */
const StableInput = ({
  label, type = "text", value, onChange, onBlur,
  placeholder, err, icon: Icon, right,
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; onBlur: () => void;
  placeholder: string; err?: string;
  icon: React.ElementType; right?: React.ReactNode;
}) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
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
          ref={ref}
          type={type}
          defaultValue={value}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full pl-11 py-3.5 text-sm text-white outline-none transition-colors duration-200"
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
      {err && (
        <p className="mt-1 text-xs" style={{ color: "#e84040" }}>{err}</p>
      )}
    </div>
  );
};

function SignupForm() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const redirect     = searchParams.get("redirect") || "/account";

  // pull stable refs from store — avoids re-render loops
  const signup    = useAuthStore(s => s.signup);
  const isLoggedIn = useAuthStore(s => s.isLoggedIn);
  const storeError = useAuthStore(s => s.error);
  const loading    = useAuthStore(s => s.loading);
  const clearError = useAuthStore(s => s.clearError);

  // local form state (never tied to store — no re-render on store change)
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [phone,     setPhone]     = useState("");
  const [password,  setPassword]  = useState("");
  const [confirm,   setConfirm]   = useState("");
  const [showPw,    setShowPw]    = useState(false);
  const [showCf,    setShowCf]    = useState(false);
  const [agree,     setAgree]     = useState(false);
  const [touched,   setTouched]   = useState<Record<string, boolean>>({});
  const [step,      setStep]      = useState<"form" | "success">("form");

  // redirect after success
  useEffect(() => {
    if (isLoggedIn && step === "success") {
      const t = setTimeout(() => router.replace(redirect), 2000);
      return () => clearTimeout(t);
    }
  }, [isLoggedIn, step, router, redirect]);

  // clear store error on unmount only
  useEffect(() => { return () => { clearError(); }; }, []); // eslint-disable-line

  const blur = (k: string) => setTouched(p => ({ ...p, [k]: true }));

  const errs = {
    firstName: touched.firstName && !firstName.trim()      ? "Required"                 : "",
    lastName:  touched.lastName  && !lastName.trim()       ? "Required"                 : "",
    email:     touched.email     && !email.includes("@")   ? "Enter a valid email"      : "",
    password:  touched.password  && password.length < 6   ? "Minimum 6 characters"     : "",
    confirm:   touched.confirm   && confirm !== password   ? "Passwords do not match"   : "",
  };

  const pwStr =
    password.length === 0 ? 0
    : password.length < 6  ? 1
    : password.length < 10 ? 2
    : /[A-Z]/.test(password) && /[0-9]/.test(password) ? 4 : 3;

  const strLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strColor = ["", "#e84040", "#f59e0b", "#3b82f6", "#22c55e"];

  const canSubmit =
    firstName.trim() && lastName.trim() && email.includes("@") &&
    password.length >= 6 && confirm === password && agree;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ firstName:true, lastName:true, email:true, password:true, confirm:true });
    if (!canSubmit) return;
    const ok = await signup({ firstName, lastName, email, password, phone });
    if (ok) setStep("success");
  };

  return (
    <div
      className="min-h-screen flex items-stretch relative overflow-hidden"
      style={{ background: "#050505" }}
    >
      <Particles count={50} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 30% 50%,rgba(201,168,76,.06) 0%,transparent 70%)",
          zIndex: 2,
        }}
      />

      {/* ── Left panel (desktop) ── */}
      <div
        className="hidden lg:flex flex-col justify-center w-[45%] px-12 xl:px-16 relative"
        style={{ zIndex: 10 }}
      >
        <Link href="/" className="absolute top-8 left-12">
          <div
            className="text-2xl font-bold tracking-[0.3em]"
            style={{ fontFamily: "var(--font-playfair)", ...G }}
          >AURUM</div>
        </Link>
        <div className="mt-20">
          <h2
            className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Join the<br /><span style={G}>Inner Circle</span>
          </h2>
          <p
            className="text-lg italic mb-10"
            style={{ fontFamily: "var(--font-cormorant)", color: "rgba(255,255,255,.45)" }}
          >
            Membership is more than an account — it is an invitation to a world
            of unparalleled horological privilege.
          </p>
          <div className="space-y-4">
            {PERKS.map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="flex items-center gap-3"
              >
                <div
                  className="w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full"
                  style={{
                    background: "rgba(201,168,76,.12)",
                    border: "1px solid rgba(201,168,76,.3)",
                  }}
                >
                  <FiCheck size={10} style={{ color: "#c9a84c" }} />
                </div>
                <span className="text-sm" style={{ color: "rgba(255,255,255,.55)" }}>{perk}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 pt-8" style={{ borderTop: "1px solid rgba(201,168,76,.1)" }}>
            <p className="text-xs tracking-widest uppercase" style={{ color: "rgba(255,255,255,.2)" }}>
              Trusted by collectors in 120+ countries
            </p>
          </div>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div
        className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 relative"
        style={{ zIndex: 10 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/">
              <div
                className="text-3xl font-bold tracking-[0.35em]"
                style={{ fontFamily: "var(--font-playfair)", ...G }}
              >AURUM</div>
            </Link>
          </div>

          <AnimatePresence mode="wait">
            {step === "form" ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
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
                    Create <span style={G}>Account</span>
                  </h1>
                  <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,.4)" }}>
                    Begin your AURUM journey today
                  </p>

                  {/* Store error */}
                  <AnimatePresence>
                    {storeError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-3 p-3 mb-5 text-sm"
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

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <StableInput
                        icon={FiUser} label="First Name"
                        value={firstName} onChange={setFirstName}
                        onBlur={() => blur("firstName")}
                        err={errs.firstName} placeholder="Alexandre"
                      />
                      <StableInput
                        icon={FiUser} label="Last Name"
                        value={lastName} onChange={setLastName}
                        onBlur={() => blur("lastName")}
                        err={errs.lastName} placeholder="Marchand"
                      />
                    </div>

                    <StableInput
                      icon={FiMail} label="Email Address" type="email"
                      value={email} onChange={setEmail}
                      onBlur={() => blur("email")}
                      err={errs.email} placeholder="your@email.com"
                    />

                    <StableInput
                      icon={FiPhone} label="Phone (optional)" type="tel"
                      value={phone} onChange={setPhone} onBlur={() => {}}
                      placeholder="+1 555 000 0000"
                    />

                    <StableInput
                      icon={FiLock} label="Password"
                      type={showPw ? "text" : "password"}
                      value={password} onChange={setPassword}
                      onBlur={() => blur("password")}
                      err={errs.password} placeholder="Min 6 characters"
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

                    {/* Password strength bar */}
                    {password.length > 0 && (
                      <div>
                        <div className="flex gap-1 mb-1">
                          {[1, 2, 3, 4].map(n => (
                            <div
                              key={n}
                              className="flex-1 h-1 rounded-full transition-all duration-300"
                              style={{
                                background: pwStr >= n ? strColor[pwStr] : "rgba(255,255,255,.08)",
                              }}
                            />
                          ))}
                        </div>
                        <p className="text-xs" style={{ color: strColor[pwStr] }}>
                          {strLabel[pwStr]}
                        </p>
                      </div>
                    )}

                    <StableInput
                      icon={FiLock} label="Confirm Password"
                      type={showCf ? "text" : "password"}
                      value={confirm} onChange={setConfirm}
                      onBlur={() => blur("confirm")}
                      err={errs.confirm} placeholder="Re-enter password"
                      right={
                        <button
                          type="button"
                          onClick={() => setShowCf(p => !p)}
                          style={{ color: "rgba(255,255,255,.3)" }}
                        >
                          {showCf ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                        </button>
                      }
                    />

                    {/* Agree checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer mt-1">
                      <button
                        type="button"
                        onClick={() => setAgree(p => !p)}
                        className="w-5 h-5 flex-shrink-0 flex items-center justify-center mt-0.5 transition-all duration-200"
                        style={{
                          border: `1px solid ${agree ? "#c9a84c" : "rgba(201,168,76,.3)"}`,
                          background: agree ? "rgba(201,168,76,.15)" : "transparent",
                        }}
                      >
                        {agree && <FiCheck size={11} style={{ color: "#c9a84c" }} />}
                      </button>
                      <span className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,.4)" }}>
                        I agree to the{" "}
                        <Link href="#" className="hover:text-white transition-colors" style={{ color: "#c9a84c" }}>
                          Terms of Service
                        </Link>{" "}and{" "}
                        <Link href="#" className="hover:text-white transition-colors" style={{ color: "#c9a84c" }}>
                          Privacy Policy
                        </Link>
                      </span>
                    </label>

                    <motion.button
                      type="submit"
                      disabled={loading || !canSubmit}
                      whileHover={{ scale: (loading || !canSubmit) ? 1 : 1.02 }}
                      whileTap={{ scale: (loading || !canSubmit) ? 1 : 0.98 }}
                      className="w-full py-4 text-black text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 mt-2 transition-opacity duration-200"
                      style={{
                        background: "linear-gradient(135deg,#c9a84c,#e4c46a,#c9a84c)",
                        opacity: !canSubmit && !loading ? 0.5 : 1,
                      }}
                    >
                      {loading
                        ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                        : <> Create My Account <FiArrowRight size={13} /></>
                      }
                    </motion.button>
                  </form>

                  <p className="text-center text-sm mt-6" style={{ color: "rgba(255,255,255,.35)" }}>
                    Already a member?{" "}
                    <Link
                      href={`/login?redirect=${encodeURIComponent(redirect)}`}
                      className="font-semibold transition-colors hover:text-white"
                      style={{ color: "#c9a84c" }}
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
              </motion.div>
            ) : (
              /* Success */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="p-10 text-center"
                style={{
                  background: "rgba(255,255,255,.025)",
                  backdropFilter: "blur(30px)",
                  border: "1px solid rgba(201,168,76,.15)",
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  className="w-20 h-20 mx-auto mb-6 flex items-center justify-center"
                  style={{ background: "rgba(201,168,76,.1)", border: "2px solid #c9a84c" }}
                >
                  <FiCheck size={36} style={{ color: "#c9a84c" }} />
                </motion.div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-white mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Welcome, <span style={G}>{firstName}</span>
                </h2>
                <p
                  className="text-lg italic mb-2"
                  style={{ fontFamily: "var(--font-cormorant)", color: "rgba(255,255,255,.55)" }}
                >
                  Your AURUM account has been created.
                </p>
                <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,.35)" }}>
                  Redirecting to your account…
                </p>
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, delay: 0.3 }}
                  className="h-px mx-auto"
                  style={{ background: "linear-gradient(90deg,transparent,#c9a84c,transparent)" }}
                />
              </motion.div>
            )}
          </AnimatePresence>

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
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ background: "#050505" }} />}>
      <SignupForm />
    </Suspense>
  );
}
