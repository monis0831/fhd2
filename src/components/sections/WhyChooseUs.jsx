import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";

import {
  Shield,
  BadgeCheck,
  Headphones,
  DollarSign,
  Truck,
  Route,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../../utils/animations";

/* ─── Sumi-e brush stroke SVG paths ─────────────────────────── */
const BrushStroke1 = ({ className }) => (
  <svg viewBox="0 0 400 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 40 Q50 5 100 30 Q160 55 220 20 Q290 -5 350 35 Q375 45 395 30"
      stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"
      fill="none" opacity="0.18"
    />
    <path
      d="M8 44 Q55 12 110 34 Q175 58 230 22 Q300 -2 355 38"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
      fill="none" opacity="0.10"
    />
  </svg>
);

const BrushSplash = ({ className }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="60" rx="52" ry="38" fill="currentColor" opacity="0.06"
      style={{ filter: "blur(6px)" }} />
    <path d="M30 55 Q45 20 70 45 Q95 70 80 90 Q60 110 35 80 Z"
      fill="currentColor" opacity="0.05" />
    <circle cx="88" cy="28" r="5" fill="currentColor" opacity="0.12" />
    <circle cx="22" cy="82" r="3" fill="currentColor" opacity="0.09" />
    <circle cx="95" cy="75" r="2.5" fill="currentColor" opacity="0.07" />
  </svg>
);

const SealMark = ({ className }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="40" height="40" rx="3" fill="currentColor" opacity="0.9"/>
    <rect x="8" y="8" width="32" height="32" rx="1.5" fill="none"
      stroke="white" strokeWidth="1.2" opacity="0.6"/>
    <path d="M16 24 L24 16 L32 24 L24 32 Z" fill="white" opacity="0.85"/>
    <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.9"/>
  </svg>
);

/* ─── Animated SVG brush line that draws itself ──────────────── */
const DrawingLine = ({ delay = 0, className }) => {
  const pathRef = useRef(null);
  const [len, setLen] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setLen(pathRef.current.getTotalLength());
    }
  }, []);

  return (
    <svg viewBox="0 0 300 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.path
        ref={pathRef}
        d="M5 25 Q40 8 90 22 Q150 38 210 15 Q255 2 295 20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
};

/* ─── Feature card with tilt + ink-drop on hover ─────────────── */
function FeatureCard({ feature, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-60, 60], [4, -4]);
  const rotateY = useTransform(x, [-60, 60], [-4, 4]);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 30 });

  const handleMouse = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  const Icon = feature.icon;

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX: springX, rotateY: springY, perspective: 800 }}
      className="group relative rounded-none border border-stone-800/20 bg-[#faf8f3] p-10 overflow-hidden cursor-default transition-shadow duration-700 hover:shadow-[0_30px_90px_rgba(30,20,10,0.13)]"
    >
      {/* WASHI PAPER TEXTURE overlay */}
      <div className="absolute inset-0 opacity-[0.035] mix-blend-multiply pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px"
        }}
      />

      {/* INK WASH bloom on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0, scale: 0.6 }}
        whileHover={{ opacity: 1, scale: 1.4 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: "radial-gradient(ellipse 60% 50% at 30% 70%, rgba(180,130,80,0.07) 0%, transparent 70%)",
        }}
      />

      {/* TOP brush accent */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#8B4513] via-[#2C1810]/60 to-transparent
        opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* LEFT brush stem line */}
      <div className="absolute left-0 top-0 w-[2px] h-full origin-top scale-y-0 group-hover:scale-y-100
        transition-transform duration-700 ease-out bg-gradient-to-b from-[#8B4513] to-transparent" />

      {/* ICON — circular ink medallion */}
      <div className="relative w-16 h-16 mb-8">
        {/* Background ink circle */}
        <motion.div
          className="absolute inset-0 rounded-full bg-[#1a0f08]"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Brushed ring */}
        <svg className="absolute -inset-1 w-[72px] h-[72px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          viewBox="0 0 72 72" fill="none">
          <motion.circle
            cx="36" cy="36" r="33"
            stroke="#8B4513" strokeWidth="1.5" strokeLinecap="round"
            strokeDasharray="207"
            initial={{ strokeDashoffset: 207 }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: index * 0.1 + 0.3, ease: "easeOut" }}
            opacity="0.5"
          />
        </svg>
        <Icon size={26} className="absolute inset-0 m-auto text-[#f5e8c8]" />
      </div>

      {/* TITLE */}
      <h3 className="relative text-xl font-bold text-[#1a0f08] mb-3 tracking-tight leading-snug"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
        {feature.title}
      </h3>

      {/* Brush underline — draws on hover */}
      <div className="relative h-[2px] mb-5 overflow-hidden w-0 group-hover:w-full transition-all duration-700 ease-out">
        <div className="absolute inset-0 bg-gradient-to-r from-[#8B4513] via-[#c17a3a] to-transparent rounded-full" />
      </div>

      {/* DESCRIPTION */}
      <p className="relative text-[#4a3828] leading-relaxed text-[0.96rem]"
        style={{ fontFamily: "'Lora', Georgia, serif" }}>
        {feature.description}
      </p>

      {/* CORNER seal mark */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-1 group-hover:translate-y-0">
        <SealMark className="w-7 h-7 text-[#8B4513]" />
      </div>
    </motion.div>
  );
}

/* ─── Bamboo vertical accent (decorative) ────────────────────── */
const BambooAccent = () => (
  <svg viewBox="0 0 24 200" className="h-40 w-4 text-[#8B4513] opacity-10" fill="none">
    <line x1="12" y1="0" x2="12" y2="200" stroke="currentColor" strokeWidth="2.5"/>
    {[30, 70, 110, 150].map(y => (
      <g key={y}>
        <ellipse cx="12" cy={y} rx="5" ry="3" fill="currentColor" opacity="0.6"/>
        <path d={`M12 ${y} Q22 ${y - 15} 24 ${y - 30}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </g>
    ))}
  </svg>
);

/* ─── Counter for ink-drop splash marks ─────────────────────── */
const InkDrops = () => (
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
    {[
      { top:"8%", right:"5%", size:180, opacity:0.04, delay:0 },
      { top:"50%", right:"12%", size:120, opacity:0.035, delay:0.3 },
      { bottom:"10%", left:"3%", size:200, opacity:0.05, delay:0.6 },
    ].map((drop, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-[#1a0f08]"
        style={{
          width: drop.size, height: drop.size * 0.7,
          top: drop.top, bottom: drop.bottom,
          left: drop.left, right: drop.right,
          opacity: 0,
          filter: "blur(30px)",
        }}
        animate={{ opacity: drop.opacity }}
        transition={{ duration: 2, delay: drop.delay, ease: "easeOut" }}
      />
    ))}
  </div>
);

/* ─── Features data ──────────────────────────────────────────── */
const features = [
  {
    icon: Truck,
    title: "Extensive Carrier Network",
    description:
      "Access to trusted transportation partners across Canada and the United States.",
  },
  {
    icon: Shield,
    title: "Safety & Compliance",
    description:
      "Strict due diligence processes to ensure secure and compliant freight operations.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description:
      "Dedicated shipment coordination and operational support whenever you need it.",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description:
      "Efficient logistics solutions optimized for both performance and cost-effectiveness.",
  },
  {
    icon: Route,
    title: "Cross-Border Expertise",
    description:
      "Reliable Canada ↔ USA freight brokerage with seamless transportation coordination.",
  },
  {
    icon: BadgeCheck,
    title: "Reliable Service Execution",
    description:
      "Modern logistics workflows designed for consistency, speed, and transparency.",
  },
];

/* ─── Main section ───────────────────────────────────────────── */
export default function WhyChooseUs() {
  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #fdf9f2 0%, #f5ede0 40%, #ede3d4 100%)",
        fontFamily: "'Lora', Georgia, serif",
      }}
    >
      {/* Google fonts injection — safe to remove if already loaded globally */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* INK WASH atmosphere drops */}
      <InkDrops />

      {/* LARGE background brush splash — top right */}
      <BrushSplash className="absolute -top-12 -right-12 w-[380px] h-[380px] text-[#8B4513]" />

      {/* LARGE background brush splash — bottom left */}
      <BrushSplash className="absolute -bottom-16 -left-16 w-[420px] h-[420px] text-[#1a0f08]" />

      {/* VERTICAL bamboo accents */}
      <div className="absolute left-6 top-20 flex gap-4 opacity-60">
        <BambooAccent />
        <BambooAccent />
      </div>
      <div className="absolute right-6 bottom-20 flex gap-4 opacity-60 rotate-180">
        <BambooAccent />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* ── HEADER ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="max-w-3xl mb-24"
        >
          {/* Eyebrow — tiny kanji-style label */}
          <motion.p
            className="uppercase tracking-[0.35em] text-xs text-[#8B4513] mb-6 flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block w-8 h-[1px] bg-[#8B4513]" />
            Why Choose Us
            <span className="inline-block w-4 h-[1px] bg-[#8B4513] opacity-50" />
          </motion.p>

          {/* MAIN heading — painted strokes feel */}
          <h2
            className="text-5xl md:text-6xl font-bold leading-[1.08] text-[#1a0f08]"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              textWrap: "balance",
              letterSpacing: "-0.025em",
            }}
          >
            Logistics Solutions{" "}
            <em
              className="not-italic inline-block relative"
              style={{ color: "#5c2d0a" }}
            >
              Built On
              {/* Hand-painted underline */}
              <motion.svg
                viewBox="0 0 200 14"
                className="absolute -bottom-2 left-0 w-full h-4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.path
                  d="M4 8 Q50 2 100 10 Q150 16 196 6"
                  stroke="#8B4513" strokeWidth="3" strokeLinecap="round" fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.6 }}
                />
              </motion.svg>
            </em>{" "}
            Reliability & Trust
          </h2>

          {/* Animated brush stroke separator */}
          <DrawingLine delay={0.4} className="mt-8 mb-8 w-72 text-[#8B4513]" />

          <p className="text-lg text-[#4a3828] leading-relaxed max-w-2xl">
            Density Freight Inc. combines operational efficiency,
            trusted carrier partnerships, and modern freight coordination
            to deliver dependable transportation solutions across North America.
          </p>
        </motion.div>

        {/* ── FEATURES GRID ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </motion.div>

        {/* ── BOTTOM SEAL / SIGNATURE ── */}
        <motion.div
          className="flex items-center gap-6 mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <DrawingLine delay={0.2} className="flex-1 max-w-xs text-[#8B4513]" />
          <div className="flex items-center gap-3">
            <SealMark className="w-10 h-10 text-[#8B4513]" />
            <span className="text-xs tracking-[0.3em] text-[#8B4513]/60 uppercase">
              Density Freight Inc.
            </span>
          </div>
          <DrawingLine delay={0.4} className="flex-1 max-w-[120px] text-[#8B4513] scale-x-[-1]" />
        </motion.div>

      </div>
    </section>
  );
}
