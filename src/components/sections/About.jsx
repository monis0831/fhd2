/**
 * SEO NOTES — add to your page-level <head> (e.g. via react-helmet or Next.js <Head>):
 *
 * <title>About Density Freight Inc. | Canadian Freight Brokerage & Cross-Border Logistics</title>
 * <meta name="description" content="Density Freight Inc. is a Canadian freight brokerage connecting shippers with fully insured carriers across North America. 5,000+ loads delivered, 98% on-time rate." />
 * <meta name="keywords" content="freight brokerage Canada, cross-border logistics, FTL LTL shipping, trucking company Canada USA, freight carrier network" />
 * <meta property="og:title" content="About Density Freight Inc. | North America Freight Brokerage" />
 * <meta property="og:description" content="Reliable, insured freight brokerage across Canada and the USA. 24/7 dispatch, real-time tracking, transparent pricing." />
 * <meta property="og:type" content="website" />
 *
 * SCHEMA MARKUP — add JSON-LD in <head>:
 * <script type="application/ld+json">{
 *   "@context": "https://schema.org",
 *   "@type": "FreightForwarder",
 *   "name": "Density Freight Inc.",
 *   "description": "Canadian freight brokerage specializing in cross-border logistics across North America.",
 *   "areaServed": ["Canada", "United States"],
 *   "serviceType": ["FTL Shipping", "LTL Freight", "Cross-Border Logistics", "Reefer Transport", "Expedited Freight"]
 * }</script>
 */

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ShieldCheck, Globe, Clock3, Truck, MoveRight, ArrowUpRight } from "lucide-react";

/* ─────────────────────────────────────────────
   BRAND PALETTE
   #002868 — Deep Navy
   #1B3FA0 — Brand Blue
   #C8102E — Brand Red
   #4DB8D4 — Globe Teal
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   MAGNETIC BUTTON
───────────────────────────────────────────── */
function MagneticButton({ children, className, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 18 });
  const sy = useSpring(y, { stiffness: 280, damping: 18 });

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.32);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.32);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

/* ─────────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────────── */
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = 16;
    const inc = target / (1800 / step);
    const t = setInterval(() => {
      v += inc;
      if (v >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(v));
    }, step);
    return () => clearInterval(t);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ─────────────────────────────────────────────
   ORBIT BUTTON — brand red
───────────────────────────────────────────── */
function OrbitButton({ onClick }) {
  const [hovered, setHovered] = useState(false);
  const chars = "GET IN TOUCH · GET IN TOUCH · ".split("");

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-28 h-28 flex-shrink-0 focus:outline-none group"
      aria-label="Contact Density Freight Inc."
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: hovered ? 360 : 0 }}
        transition={
          hovered
            ? { duration: 6, ease: "linear", repeat: Infinity }
            : { duration: 0.6, ease: "easeOut" }
        }
      >
        <defs>
          <path
            id="orbitPath"
            d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
          />
        </defs>
        <text fontSize="9.5" fontWeight="700" letterSpacing="2" fill="#C8102E">
          <textPath href="#orbitPath">{chars.join("")}</textPath>
        </text>
      </motion.svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: hovered ? 1.12 : 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            background: "#C8102E",
            boxShadow: hovered ? "0 0 32px rgba(200,16,46,0.55)" : "0 0 0px transparent",
            transition: "box-shadow 0.4s ease",
          }}
        >
          <ArrowUpRight size={20} color="#ffffff" />
        </motion.div>
      </div>
    </button>
  );
}

/* ─────────────────────────────────────────────
   STAT CARD — brand colours
───────────────────────────────────────────── */
function StatCard({ item, index }) {
  const Icon = item.icon;
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const inView = useInView(cardRef, { once: true, margin: "-50px" });

  // Cycle through brand accent colours
  const accentColors = [
    { bg: "rgba(77,184,212,0.12)",  border: "rgba(77,184,212,0.30)",  icon: "#4DB8D4", glow: "rgba(77,184,212,0.25)"  },
    { bg: "rgba(200,16,46,0.12)",   border: "rgba(200,16,46,0.30)",   icon: "#C8102E", glow: "rgba(200,16,46,0.25)"   },
    { bg: "rgba(27,63,160,0.18)",   border: "rgba(27,63,160,0.35)",   icon: "#4DB8D4", glow: "rgba(27,63,160,0.30)"   },
    { bg: "rgba(200,16,46,0.10)",   border: "rgba(200,16,46,0.25)",   icon: "#C8102E", glow: "rgba(200,16,46,0.20)"   },
  ];

  const accent = accentColors[index % accentColors.length];

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 56, scale: 0.93 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.11, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const r = cardRef.current.getBoundingClientRect();
        setTilt({
          x: ((e.clientX - r.left) / r.width - 0.5) * 12,
          y: ((e.clientY - r.top) / r.height - 0.5) * -12,
        });
      }}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      style={{
        transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: hovered ? "transform 0.07s linear" : "transform 0.55s cubic-bezier(0.22,1,0.36,1)",
        background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
        border: `1px solid ${hovered ? accent.border : "rgba(255,255,255,0.07)"}`,
        backdropFilter: "blur(12px)",
      }}
      className="group relative rounded-3xl p-7 overflow-hidden cursor-default transition-[border-color] duration-500"
    >
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ background: `radial-gradient(ellipse at 30% 30%, ${accent.bg}, transparent 70%)` }}
      />

      <span
        className="absolute top-6 right-6 text-[10px] font-mono font-bold tracking-widest select-none"
        style={{ color: accent.icon, opacity: 0.45 }}
      >
        0{index + 1}
      </span>

      <div
        className="relative w-11 h-11 rounded-2xl flex items-center justify-center mb-6"
        style={{ background: accent.bg }}
      >
        <Icon size={20} style={{ color: accent.icon }} />
        <motion.div
          className="absolute inset-0 rounded-2xl"
          animate={{ boxShadow: hovered ? `0 0 20px ${accent.glow}` : "0 0 0px transparent" }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* SEO: use h3 with descriptive text for stat cards */}
      <h3 className="relative text-base font-bold text-white mb-2.5 leading-snug">
        {item.title}
      </h3>
      <p className="relative text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
        {item.text}
      </p>

      <motion.div
        className="absolute bottom-0 left-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, ${accent.icon}, transparent)` }}
        initial={{ width: "0%" }}
        animate={hovered ? { width: "60%" } : { width: "0%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.article>
  );
}

/* ─────────────────────────────────────────────
   NOISE OVERLAY
───────────────────────────────────────────── */
function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   MAIN ABOUT SECTION
───────────────────────────────────────────── */
export default function About() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const blob1Y   = useTransform(scrollYProgress, [0, 1], ["0%",  "22%"]);
  const blob2Y   = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const headingY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-6%"]);

  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: Globe,
      title: "North America Coverage",
      text: "Extensive freight network spanning every major corridor across Canada and the United States.",
    },
    {
      icon: ShieldCheck,
      title: "Insured Carrier Network",
      text: "Fully vetted, compliant carriers with complete insurance documentation and real-time tracking.",
    },
    {
      icon: Clock3,
      title: "24/7 Dispatch Support",
      text: "Around-the-clock operational support and proactive shipment coordination whenever you need it.",
    },
    {
      icon: Truck,
      title: "Reliable Freight Operations",
      text: "Efficient logistics solutions engineered around the demands of modern supply chains.",
    },
  ];

  const metrics = [
    { value: 5000, suffix: "+", label: "Loads Delivered"  },
    { value: 98,   suffix: "%", label: "On-Time Rate"     },
    { value: 200,  suffix: "+", label: "Carrier Partners" },
  ];

  // SEO-rich marquee — keyword-dense service terms
  const marqueeItems = [
    "North America Coverage", "Insured Carriers", "24/7 Dispatch",
    "Full Compliance", "Real-Time Tracking", "Same-Day Quotes",
    "Transparent Pricing", "Dedicated Support", "Cross-Border Freight",
    "Canadian Freight Broker", "FTL & LTL Shipping",
  ];

  return (
    // SEO: id="about" helps anchor links & crawlers identify the section
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Density Freight Inc. — Canadian freight brokerage"
      className="relative pt-16 pb-36 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #02061A 0%, #030B1F 55%, #020818 100%)",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <NoiseOverlay />

      {/* ── BRAND BLUE GLOW TOP-RIGHT ── */}
      <motion.div
        style={{ y: blob1Y }}
        className="pointer-events-none absolute -top-32 -right-40 w-[640px] h-[640px] rounded-full"
        animate={{ opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        initial={{ opacity: 0.18 }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(27,63,160,0.30) 0%, transparent 68%)",
            filter: "blur(50px)",
          }}
        />
      </motion.div>

      {/* ── BRAND RED GLOW BOTTOM-LEFT ── */}
      <motion.div
        style={{ y: blob2Y }}
        className="pointer-events-none absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(200,16,46,0.16) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
      </motion.div>

      {/* ── TEAL GLOW MID ── */}
      <div
        className="pointer-events-none absolute top-[40%] left-[30%] w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(77,184,212,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* ── SUBTLE GRID ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 75% 60% at 50% 40%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* ── EYEBROW — SEO: descriptive, keyword-rich ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 mb-10"
        >
          <span
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.25em] uppercase px-4 py-2 rounded-full"
            style={{
              background: "rgba(200,16,46,0.12)",
              border: "1px solid rgba(200,16,46,0.30)",
              color: "#C8102E",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#C8102E" }}
            />
            About Density Freight
          </span>
        </motion.div>

        {/* ── HEADLINE — SEO: h1-level semantics, keyword-targeted ── */}
        <motion.div style={{ y: headingY }} className="mb-20 lg:mb-24">
          {/* SEO: primary h2 with target keywords */}
          <motion.h2
            initial={{ opacity: 0, y: 44 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold leading-[1.02] tracking-[-0.02em] text-white"
            style={{ textWrap: "balance" }}
          >
            Reliable Freight
            <br />
            <span className="relative inline-block">
              {/* outline state */}
              <span
                className="relative z-10"
                style={{
                  WebkitTextStroke: "1.5px rgba(77,184,212,0.55)",
                  color: "transparent",
                }}
              >
                Brokerage
              </span>
              {/* fill sweep — brand teal */}
              <motion.span
                aria-hidden
                className="absolute inset-0 z-20 overflow-hidden"
                style={{ WebkitTextStroke: "0px", color: "#4DB8D4" }}
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={inView ? { clipPath: "inset(0 0% 0 0)" } : {}}
                transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                Brokerage
              </motion.span>
            </span>
            {" "}Built for
            <br />
            <span style={{ color: "rgba(255,255,255,0.28)" }}>Modern Logistics</span>
          </motion.h2>
        </motion.div>

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-20 items-start">

          {/* LEFT COLUMN */}
          <div>
            {/* SEO: descriptive paragraph with keywords */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg leading-relaxed max-w-[52ch]"
              style={{ color: "rgba(255,255,255,0.52)" }}
            >
              Density Freight Inc. is a <strong style={{ color: "rgba(255,255,255,0.75)", fontWeight: 600 }}>Canadian-based freight brokerage</strong> specializing in connecting shippers with trusted, fully insured carriers across North America.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-lg leading-relaxed max-w-[52ch]"
              style={{ color: "rgba(255,255,255,0.52)" }}
            >
              We are committed to safe, reliable, and cost-effective <strong style={{ color: "rgba(255,255,255,0.75)", fontWeight: 600 }}>cross-border logistics</strong> while maintaining transparency, compliance, and exceptional customer service at every mile.
            </motion.p>

            {/* METRIC STRIP — brand colours per cell */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid grid-cols-3 gap-px"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "20px",
                overflow: "hidden",
              }}
              // SEO: aria-label summarises the stats for screen readers
              aria-label="Density Freight key statistics"
            >
              {metrics.map((m, i) => (
                <div
                  key={m.label}
                  className="flex flex-col items-center justify-center py-7 px-4"
                  style={{ background: "rgba(2,6,26,0.75)" }}
                >
                  <span
                    className="text-3xl font-bold tabular-nums leading-none"
                    style={{
                      color: i === 0 ? "#4DB8D4" : i === 1 ? "#C8102E" : "#1B3FA0",
                    }}
                  >
                    <Counter target={m.value} suffix={m.suffix} />
                  </span>
                  <span
                    className="mt-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-center"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA ROW */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 flex items-center gap-8"
            >
              <OrbitButton />
              <div>
                <p
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "rgba(255,255,255,0.28)" }}
                >
                  Ready to ship?
                </p>
                <p className="mt-1 text-base font-bold text-white">
                  Talk to our team today
                </p>
              </div>
            </motion.div>

            {/* CONTACT BUTTON — brand red */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.64 }}
              className="mt-6"
            >
              <MagneticButton
                className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold overflow-hidden"
                style={{
                  background: "rgba(200,16,46,0.12)",
                  border: "1px solid rgba(200,16,46,0.35)",
                  color: "white",
                }}
                aria-label="Contact Density Freight Inc. for a freight quote"
              >
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "rgba(200,16,46,0.22)" }}
                />
                <span className="relative">Contact Us</span>
                <MoveRight
                  size={14}
                  className="relative group-hover:translate-x-0.5 transition-transform duration-300"
                />
              </MagneticButton>
            </motion.div>
          </div>

          {/* RIGHT: STAT CARDS — SEO: wrapped in <aside> with label */}
          <aside aria-label="Key capabilities of Density Freight Inc.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((item, index) => (
                <StatCard key={index} item={item} index={index} />
              ))}
            </div>
          </aside>

        </div>

        {/* ── MARQUEE STRIP — brand red dots ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-24 relative overflow-hidden py-5"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
          aria-hidden="true"
        >
          <div
            className="flex gap-14 whitespace-nowrap"
            style={{ animation: "marq 28s linear infinite", width: "max-content" }}
          >
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-4 text-sm font-semibold"
                style={{ color: "rgba(255,255,255,0.20)" }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "#C8102E" }}
                />
                {t}
              </span>
            ))}
          </div>

          {/* fade edges — match section bg */}
          <div
            className="absolute inset-y-0 left-0 w-20 pointer-events-none"
            style={{ background: "linear-gradient(90deg, #02061A, transparent)" }}
          />
          <div
            className="absolute inset-y-0 right-0 w-20 pointer-events-none"
            style={{ background: "linear-gradient(-90deg, #02061A, transparent)" }}
          />
        </motion.div>

      </div>

      <style>{`
        @keyframes marq {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="animation: marq"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
