import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import {
  Shield,
  BadgeCheck,
  Headphones,
  DollarSign,
  Truck,
  Route,
} from "lucide-react";
import { fadeUp, staggerContainer } from "../../utils/animations";

/* ── Palette ────────────────────────────────────────────────────
   #002868  Deep Navy    – primary bg
   #1B3FA0  Brand Blue   – mid accent
   #4DB8D4  Globe Teal   – bright highlight / glow
   #C8102E  Brand Red    – danger accent
   #FFFFFF  White        – text / surfaces
   ──────────────────────────────────────────────────────────── */

/* ── Ambient orb (blurred glow blob) ───────────────────────── */
const Orb = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{
      filter: "blur(90px)",
      opacity: 0.18,
      ...style,
    }}
  />
);

/* ── Thin animated rule ─────────────────────────────────────── */
const Rule = ({ delay = 0, color = "#4DB8D4", className = "" }) => (
  <motion.div
    className={`h-px ${className}`}
    style={{ background: color, transformOrigin: "left" }}
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
  />
);

/* ── Feature card ───────────────────────────────────────────── */
function FeatureCard({ feature, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-80, 80], [5, -5]), { stiffness: 180, damping: 28 });
  const rotY = useSpring(useTransform(mx, [-80, 80], [-5, 5]), { stiffness: 180, damping: 28 });

  /* spotlight position for glass shimmer */
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const handleMouse = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    mx.set(dx - r.width / 2);
    my.set(dy - r.height / 2);
    setSpotlight({ x: (dx / r.width) * 100, y: (dy / r.height) * 100 });
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  const Icon = feature.icon;

  /* Alternate teal / red accent per card */
  const accent = index % 3 === 2 ? "#C8102E" : index % 3 === 1 ? "#4DB8D4" : "#4DB8D4";
  const accentDim = index % 3 === 2 ? "rgba(200,16,46,0.15)" : "rgba(77,184,212,0.12)";

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ rotateX: rotX, rotateY: rotY, perspective: 1000, transformStyle: "preserve-3d" }}
      className="relative rounded-2xl overflow-hidden cursor-default group"
    >
      {/* Glass card shell */}
      <div
        className="relative h-full p-8 rounded-2xl transition-shadow duration-700"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.09)",
          boxShadow: hovered
            ? `0 0 0 1px ${accent}55, 0 32px 64px rgba(0,0,0,0.45)`
            : "0 8px 32px rgba(0,0,0,0.35)",
        }}
      >
        {/* Moving spotlight shimmer */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.06) 0%, transparent 60%)`,
          }}
        />

        {/* Accent top border — slides in on hover */}
        <div
          className="absolute top-0 left-0 h-[2px] transition-all duration-700 ease-out rounded-t-2xl"
          style={{
            width: hovered ? "100%" : "0%",
            background: `linear-gradient(90deg, ${accent}, transparent)`,
          }}
        />

        {/* Icon */}
        <div className="relative mb-7">
          <motion.div
            className="w-14 h-14 rounded-xl flex items-center justify-center"
            animate={{ boxShadow: hovered ? `0 0 28px ${accent}55` : "none" }}
            transition={{ duration: 0.5 }}
            style={{ background: accentDim, border: `1px solid ${accent}44` }}
          >
            <Icon size={22} style={{ color: accent }} />
          </motion.div>
        </div>

        {/* Index */}
        <div
          className="absolute top-7 right-7 text-[3.8rem] font-black leading-none select-none"
          style={{
            fontFamily: "'Outfit', sans-serif",
            color: "rgba(255,255,255,0.04)",
            letterSpacing: "-0.05em",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Title */}
        <h3
          className="text-white text-lg font-semibold mb-3 leading-snug"
          style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.01em" }}
        >
          {feature.title}
        </h3>

        {/* Underline */}
        <div
          className="h-px mb-5 transition-all duration-700 ease-out"
          style={{
            width: hovered ? "3rem" : "1.5rem",
            background: accent,
            opacity: hovered ? 1 : 0.35,
          }}
        />

        {/* Description */}
        <p
          className="text-sm leading-relaxed"
          style={{ color: "rgba(255,255,255,0.52)", fontFamily: "'Outfit', sans-serif" }}
        >
          {feature.description}
        </p>

        {/* Arrow */}
        <motion.div
          className="absolute bottom-7 right-7"
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 6 }}
          transition={{ duration: 0.35 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 15L15 5M15 5H8M15 5V12"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ── Features data ──────────────────────────────────────────── */
const features = [
  {
    icon: Truck,
    title: "Extensive Carrier Network",
    description: "Access to trusted transportation partners across Canada and the United States.",
  },
  {
    icon: Shield,
    title: "Safety & Compliance",
    description: "Strict due diligence processes to ensure secure and compliant freight operations.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description: "Dedicated shipment coordination and operational support whenever you need it.",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description: "Efficient logistics solutions optimized for both performance and cost-effectiveness.",
  },
  {
    icon: Route,
    title: "Cross-Border Expertise",
    description: "Reliable Canada ↔ USA freight brokerage with seamless transportation coordination.",
  },
  {
    icon: BadgeCheck,
    title: "Reliable Service Execution",
    description: "Modern logistics workflows designed for consistency, speed, and transparency.",
  },
];

/* ── Section ────────────────────────────────────────────────── */
export default function WhyChooseUs() {
  return (
    <section
      className="relative py-36 overflow-hidden"
      style={{ background: "#030d1e" }}
    >
      {/* Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* ── AMBIENT BACKGROUND LAYER ── */}

      {/* Base gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% -10%, #002868 0%, #030d1e 65%)",
        }}
      />

      {/* Orb cluster */}
      <Orb style={{ width: 700, height: 700, top: "-15%", left: "55%", background: "#1B3FA0" }} />
      <Orb style={{ width: 500, height: 500, top: "40%", left: "-10%", background: "#002868" }} />
      <Orb style={{ width: 320, height: 320, bottom: "5%", right: "5%", background: "#C8102E" }} />
      <Orb style={{ width: 200, height: 200, top: "20%", right: "20%", background: "#4DB8D4", opacity: 0.1 }} />

      {/* Dot-grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(77,184,212,0.18) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* ── CONTENT ── */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── HEADER ── */}
        <motion.div
          className="mb-24 max-w-4xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "rgba(77,184,212,0.1)",
                border: "1px solid rgba(77,184,212,0.3)",
                color: "#4DB8D4",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Why Choose Us
            </span>
          </motion.div>

          {/* Heading */}
          <h2
            className="font-black leading-[1.04] mb-8"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(3rem, 6.5vw, 5.5rem)",
              letterSpacing: "-0.035em",
            }}
          >
            <span style={{ color: "#fff" }}>Logistics</span>
            <br />
            <span style={{ color: "#fff" }}>solutions </span>
            <span
              className="relative inline-block"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(77,184,212,0.6)",
              }}
            >
              built on
            </span>
            <br />
            <span style={{ color: "#fff" }}>reliability </span>
            <span
              className="relative"
              style={{
                background: "linear-gradient(90deg, #4DB8D4 0%, #1B3FA0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              &amp; trust
            </span>
          </h2>

          <Rule delay={0.4} className="w-24 mb-8" />

          <p
            className="text-lg leading-relaxed max-w-xl"
            style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}
          >
            Density Freight Inc. combines operational efficiency,
            trusted carrier partnerships, and modern freight coordination
            to deliver dependable transportation solutions across North America.
          </p>
        </motion.div>

        {/* ── GRID ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {features.map((f, i) => (
            <FeatureCard key={i} feature={f} index={i} />
          ))}
        </motion.div>

        {/* ── FOOTER ── */}
        <motion.div
          className="mt-20 flex items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(77,184,212,0.2))" }} />
          <span
            className="text-xs font-semibold tracking-[0.25em] uppercase"
            style={{ color: "rgba(255,255,255,0.2)", fontFamily: "'Outfit', sans-serif" }}
          >
            Density Freight Inc.
          </span>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#C8102E" }} />
          <div className="flex-1 h-px max-w-[80px]" style={{ background: "linear-gradient(90deg, rgba(77,184,212,0.2), transparent)" }} />
        </motion.div>

      </div>
    </section>
  );
}
