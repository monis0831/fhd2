import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  animate,
} from "framer-motion";
import { MapPinned, Truck, Globe2, ArrowRight } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   BRAND PALETTE
   #1B3FA0  Brand Blue
   #C8102E  Brand Red
   #002868  Deep Navy
   #4DB8D4  Globe Teal
   #FF0000  Maple Red
   #FFFFFF  White
───────────────────────────────────────────────────────────── */

/* ── Animated counter ──────────────────────────────────────── */
function AnimatedStat({ value, suffix = "", prefix = "" }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useRef(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Use useEffect from react
  const hasRun = useRef(false);
  const rafId = useRef(null);
  const domRef = useRef(null);

  const startCount = () => {
    if (hasRun.current || isNaN(Number(value))) return;
    hasRun.current = true;
    const controls = animate(0, Number(value), {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toString()),
    });
    return controls.stop;
  };

  if (isNaN(Number(value))) return <span>{value}</span>;

  return (
    <motion.span
      onViewportEnter={startCount}
      viewport={{ once: true, amount: 0.8 }}
    >
      {prefix}{display}{suffix}
    </motion.span>
  );
}

/* ── North America SVG Map ─────────────────────────────────── */
function NorthAmericaMap() {
  const paths = {
    canada: "M120 30 L180 18 L260 22 L320 35 L340 60 L310 85 L280 78 L240 90 L200 82 L160 95 L130 88 L105 70 Z",
    usa: "M130 95 L160 95 L200 88 L240 95 L280 85 L310 90 L320 140 L300 175 L260 180 L220 175 L180 180 L145 170 L120 145 L115 115 Z",
    mexico: "M145 175 L180 185 L220 180 L255 185 L240 215 L210 225 L180 218 L155 205 Z",
  };

  const routePoints = [
    { id: "toronto",    x: 240, y: 88,  label: "Toronto",   color: "#4DB8D4" },
    { id: "chicago",    x: 215, y: 118, label: "Chicago",   color: "#4DB8D4" },
    { id: "newyork",    x: 268, y: 112, label: "New York",  color: "#FFFFFF" },
    { id: "houston",    x: 200, y: 160, label: "Houston",   color: "#4DB8D4" },
    { id: "vancouver",  x: 128, y: 72,  label: "Vancouver", color: "#4DB8D4" },
    { id: "losangeles", x: 140, y: 145, label: "LA",        color: "#FFFFFF" },
  ];

  const routes = [
    { from: "toronto",   to: "chicago" },
    { from: "chicago",   to: "houston" },
    { from: "toronto",   to: "newyork" },
    { from: "vancouver", to: "chicago" },
    { from: "chicago",   to: "losangeles" },
    { from: "houston",   to: "losangeles" },
  ];

  const getPoint = (id) => routePoints.find((p) => p.id === id);
  const [hoveredPin, setHoveredPin] = useState(null);

  return (
    <svg viewBox="80 15 290 230" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="mapGlowBrand" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4DB8D4" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4DB8D4" stopOpacity="0" />
        </radialGradient>
        <filter id="pinGlowBrand">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="routeGlowBrand">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="routeGradBrand" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4DB8D4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4DB8D4" stopOpacity="0.1" />
        </linearGradient>
        <marker id="arrowBrand" markerWidth="6" markerHeight="4" refX="3" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#4DB8D4" opacity="0.8" />
        </marker>
        {/* Canada fill gradient */}
        <linearGradient id="canadaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#002868" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#001845" stopOpacity="0.95" />
        </linearGradient>
        {/* USA fill gradient */}
        <linearGradient id="usaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D1F52" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#091540" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Background glow */}
      <ellipse cx="220" cy="130" rx="130" ry="100" fill="url(#mapGlowBrand)" />

      {/* Canada */}
      <motion.path
        d={paths.canada}
        fill="url(#canadaGrad)"
        stroke="#4DB8D4"
        strokeWidth="1"
        strokeOpacity="0.35"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        whileHover={{ strokeOpacity: 0.7, fill: "#1B3FA0" }}
      />

      {/* USA */}
      <motion.path
        d={paths.usa}
        fill="url(#usaGrad)"
        stroke="#4DB8D4"
        strokeWidth="1"
        strokeOpacity="0.25"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
        whileHover={{ strokeOpacity: 0.6 }}
      />

      {/* Mexico */}
      <motion.path
        d={paths.mexico}
        fill="#060E28"
        stroke="#4DB8D4"
        strokeWidth="0.8"
        strokeOpacity="0.15"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
      />

      {/* Border CAN/USA dashed */}
      <motion.line
        x1="120" y1="95" x2="310" y2="90"
        stroke="#C8102E"
        strokeWidth="0.8"
        strokeOpacity="0.4"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.4 }}
      />

      {/* Route lines */}
      {routes.map(({ from, to }, i) => {
        const a = getPoint(from);
        const b = getPoint(to);
        const mx = (a.x + b.x) / 2;
        const my = Math.min(a.y, b.y) - 15;
        const d = `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
        return (
          <motion.path
            key={`${from}-${to}`}
            d={d}
            fill="none"
            stroke="#4DB8D4"
            strokeWidth="1.2"
            strokeOpacity="0.5"
            strokeLinecap="round"
            filter="url(#routeGlowBrand)"
            markerEnd="url(#arrowBrand)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}

      {/* Pulse rings + pin dots */}
      {routePoints.map((pin, i) => (
        <g key={pin.id}>
          {hoveredPin === pin.id && (
            <>
              <motion.circle
                cx={pin.x} cy={pin.y} r="16"
                fill="none" stroke="#4DB8D4" strokeWidth="1"
                initial={{ scale: 0.5, opacity: 0.8 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
              />
              <motion.circle
                cx={pin.x} cy={pin.y} r="10"
                fill="none" stroke="#4DB8D4" strokeWidth="1"
                initial={{ scale: 0.5, opacity: 0.6 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.3, repeat: Infinity }}
                style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
              />
            </>
          )}

          {/* Ambient pulse */}
          <motion.circle
            cx={pin.x} cy={pin.y} r="8"
            fill="none" stroke="#4DB8D4" strokeWidth="0.8"
            initial={{ scale: 1, opacity: 0.35 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 2, delay: i * 0.35, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
          />

          {/* Pin dot */}
          <motion.circle
            cx={pin.x} cy={pin.y} r="4.5"
            fill={pin.color}
            filter="url(#pinGlowBrand)"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.12, type: "spring", stiffness: 260 }}
            onHoverStart={() => setHoveredPin(pin.id)}
            onHoverEnd={() => setHoveredPin(null)}
            style={{ cursor: "pointer" }}
            whileHover={{ r: 6.5 }}
          />

          {/* Label */}
          <motion.text
            x={pin.x + 7} y={pin.y + 1}
            fontSize="6"
            fill="#FFFFFF"
            opacity="0.65"
            fontFamily="'Barlow Condensed', sans-serif"
            fontWeight="600"
            letterSpacing="0.05em"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: hoveredPin === pin.id ? 1 : 0.65 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + i * 0.12 }}
          >
            {pin.label}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}

/* ── Stat Card ─────────────────────────────────────────────── */
function StatCard({ icon: Icon, headline, sub, delay = 0, accent = "#4DB8D4" }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative group overflow-hidden rounded-2xl cursor-default"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${hovered ? accent + "55" : "rgba(255,255,255,0.08)"}`,
        backdropFilter: "blur(12px)",
        boxShadow: hovered ? `0 0 40px ${accent}18, inset 0 1px 0 rgba(255,255,255,0.06)` : "none",
        transition: "border-color 0.5s, box-shadow 0.5s",
        padding: "1.5rem",
      }}
    >
      {/* Sweep top line */}
      <div
        className="absolute top-0 left-0 h-[2px] rounded-t-2xl transition-all duration-700 ease-out"
        style={{
          width: hovered ? "100%" : "0%",
          background: `linear-gradient(90deg, ${accent}, transparent)`,
        }}
      />

      {/* Icon */}
      <motion.div
        animate={{ rotate: hovered ? 6 : 0, scale: hovered ? 1.12 : 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mb-4"
        style={{ color: accent }}
      >
        <Icon size={24} strokeWidth={1.6} />
      </motion.div>

      <h3
        className="text-2xl font-bold text-white tracking-tight mb-1"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
      >
        {headline}
      </h3>
      <p
        className="text-xs uppercase tracking-widest"
        style={{ color: "rgba(255,255,255,0.38)", fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.18em" }}
      >
        {sub}
      </p>
    </motion.div>
  );
}

/* ── Animated divider rule ─────────────────────────────────── */
function SweepRule({ delay = 0, color = "#4DB8D4", maxWidth = 80 }) {
  return (
    <motion.div
      style={{ background: color, height: 1.5, originX: 0 }}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`w-${maxWidth}`}
    />
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export default function Coverage() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY   = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-7%"]);
  const mapY  = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const springBgY   = useSpring(bgY,   { stiffness: 55, damping: 20 });
  const springTextY = useSpring(textY, { stiffness: 55, damping: 20 });
  const springMapY  = useSpring(mapY,  { stiffness: 55, damping: 20 });

  const [btnHover, setBtnHover] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative py-36 overflow-hidden text-white"
      style={{ background: "#020C1E" }}
    >
      {/* ── FONT IMPORT ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* ══ PARALLAX BACKGROUND ══════════════════════════════ */}
      <motion.div style={{ y: springBgY }} className="absolute inset-0 pointer-events-none">

        {/* Top navy radial */}
        <div
          className="absolute top-[-12%] left-1/2 -translate-x-1/2 w-[1000px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(0,40,104,0.55) 0%, transparent 70%)", filter: "blur(60px)" }}
        />

        {/* Teal mid-right glow */}
        <div
          className="absolute top-[25%] right-[-8%] w-[420px] h-[420px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(77,184,212,0.1) 0%, transparent 70%)", filter: "blur(50px)" }}
        />

        {/* Red bottom-left accent */}
        <div
          className="absolute bottom-[-5%] left-[-5%] w-[320px] h-[320px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(200,16,46,0.12) 0%, transparent 70%)", filter: "blur(60px)" }}
        />

        {/* Fine dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(77,184,212,0.14) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
          }}
        />

        {/* Diagonal vignette */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.45) 0%, transparent 55%, rgba(0,0,0,0.45) 100%)" }}
        />

        {/* Top rule stripe */}
        <div
          className="absolute top-0 inset-x-0 h-[3px]"
          style={{ background: "linear-gradient(90deg, #C8102E 0%, #1B3FA0 40%, #4DB8D4 65%, #1B3FA0 80%, transparent 100%)" }}
        />
      </motion.div>

      {/* ── FLOATING PARTICLES ──────────────────────────────── */}
      {[...Array(14)].map((_, i) => {
        const size = Math.random() * 2 + 1;
        const isRed = i % 5 === 0;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: size,
              height: size,
              left: `${8 + Math.random() * 84}%`,
              top: `${8 + Math.random() * 84}%`,
              background: isRed ? "#C8102E" : "#4DB8D4",
              opacity: 0,
            }}
            animate={{ opacity: [0, isRed ? 0.55 : 0.4, 0], y: [0, -(25 + Math.random() * 40)] }}
            transition={{ duration: 3 + Math.random() * 4, delay: Math.random() * 6, repeat: Infinity, ease: "easeOut" }}
          />
        );
      })}

      {/* ══ MAIN GRID ════════════════════════════════════════ */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28 items-center">

          {/* ── LEFT CONTENT ───────────────────────────────── */}
          <motion.div style={{ y: springTextY }}>

            {/* Eyebrow */}
            <motion.div
              className="flex items-center gap-3 mb-7"
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="inline-block h-[2px] bg-[#C8102E]"
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
              />
              <span
                className="text-[0.65rem] font-semibold uppercase tracking-[0.28em]"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "#C8102E" }}
              >
                Coverage Network
              </span>
              <motion.span
                className="inline-block h-px"
                style={{ background: "linear-gradient(90deg, rgba(200,16,46,0.4), transparent)" }}
                initial={{ width: 0 }}
                whileInView={{ width: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
            </motion.div>

            {/* Headline — line by line reveal */}
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(2.6rem, 5.5vw, 4.4rem)",
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                marginBottom: "2rem",
              }}
            >
              {[
                { text: "Cross-Border", style: { color: "#FFFFFF" } },
                { text: "Freight Coverage", style: { color: "#4DB8D4", fontStyle: "italic", fontWeight: 700 } },
                { text: "Across North America", style: { color: "#FFFFFF" } },
              ].map((line, li) => (
                <div key={li} style={{ overflow: "hidden" }}>
                  <motion.span
                    className="block"
                    style={line.style}
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, delay: 0.1 + li * 0.13, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line.text}
                  </motion.span>
                </div>
              ))}
            </div>

            {/* Separator */}
            <motion.div
              className="flex items-center gap-3 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
            >
              <motion.div
                style={{ height: 1, background: "linear-gradient(90deg, rgba(77,184,212,0.7), transparent)" }}
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4DB8D4", opacity: 0.7 }} />
            </motion.div>

            {/* Body copy */}
            <motion.p
              className="text-base leading-relaxed max-w-md"
              style={{ color: "rgba(255,255,255,0.48)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Density Freight Inc. delivers reliable freight brokerage
              and transportation coordination throughout Canada and
              the United States — with trusted carrier partnerships
              and seamless logistics execution built for every corridor.
            </motion.p>

            {/* Stat cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StatCard icon={Truck}     headline="24/7"       sub="Dispatch Support"   delay={0.5}  accent="#4DB8D4" />
              <StatCard icon={Globe2}    headline="CAN ↔ USA"  sub="Freight Coverage"   delay={0.65} accent="#1B3FA0" />
              <StatCard icon={MapPinned} headline="Nationwide" sub="Logistics Network"  delay={0.8}  accent="#C8102E" />
            </div>

            {/* CTA Button */}
            <motion.div
              className="mt-10 inline-block"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.9 }}
            >
              <button
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
                className="relative flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  border: `1px solid ${btnHover ? "#4DB8D4" : "rgba(77,184,212,0.35)"}`,
                  color: btnHover ? "#020C1E" : "#4DB8D4",
                  background: btnHover ? "#4DB8D4" : "transparent",
                  boxShadow: btnHover ? "0 0 48px rgba(77,184,212,0.3)" : "none",
                  transition: "all 0.45s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                {/* Sweep fill */}
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "#4DB8D4",
                    transform: btnHover ? "translateX(0)" : "translateX(-105%)",
                    transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
                <span className="relative">Explore Coverage</span>
                <motion.span
                  className="relative"
                  animate={{ x: btnHover ? 4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight size={17} strokeWidth={2} />
                </motion.span>
              </button>
            </motion.div>
          </motion.div>

          {/* ── RIGHT MAP PANEL ─────────────────────────────── */}
          <motion.div style={{ y: springMapY }} className="relative">

            {/* Outer glow ring */}
            <div
              className="absolute -inset-[2px] rounded-[40px] pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(77,184,212,0.18) 0%, transparent 55%, rgba(27,63,160,0.12) 100%)",
                borderRadius: 40,
              }}
            />

            {/* Card */}
            <motion.div
              className="relative overflow-hidden"
              style={{
                borderRadius: 36,
                border: "1px solid rgba(77,184,212,0.15)",
                background: "rgba(2,12,30,0.85)",
                backdropFilter: "blur(24px)",
              }}
              initial={{ opacity: 0, scale: 0.96, y: 32 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top chrome bar */}
              <div
                className="flex items-center gap-2 px-6 py-4"
                style={{ borderBottom: "1px solid rgba(77,184,212,0.1)" }}
              >
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(200,16,46,0.55)" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.18)" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(77,184,212,0.22)" }} />
                <span
                  className="ml-auto text-[10px] tracking-[0.28em] uppercase"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "rgba(77,184,212,0.4)" }}
                >
                  Live Network
                </span>
                <motion.div
                  className="w-1.5 h-1.5 rounded-full ml-2"
                  style={{ background: "#4DB8D4" }}
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              </div>

              {/* Inner ambient glow */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[300px] rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse, rgba(27,63,160,0.15) 0%, transparent 70%)",
                  filter: "blur(30px)",
                }}
              />

              {/* Map */}
              <div className="relative p-4 h-[480px]">
                <NorthAmericaMap />
              </div>

              {/* Footer */}
              <div
                className="flex items-center justify-between px-6 pb-5 pt-3"
                style={{ borderTop: "1px solid rgba(77,184,212,0.07)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#4DB8D4", boxShadow: "0 0 8px rgba(77,184,212,0.8)" }}
                  />
                  <span
                    className="text-[10px] tracking-widest uppercase"
                    style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    Active Routes
                  </span>
                </div>
                <span
                  className="text-[10px] tracking-wider"
                  style={{ color: "rgba(255,255,255,0.2)", fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  CAN ↔ USA Corridor
                </span>
              </div>
            </motion.div>

            {/* Floating badge — top right */}
            <motion.div
              className="absolute -top-4 -right-4 flex items-center gap-2 rounded-xl px-4 py-2.5"
              style={{
                background: "rgba(2,12,30,0.92)",
                border: "1px solid rgba(77,184,212,0.25)",
                backdropFilter: "blur(20px)",
              }}
              initial={{ opacity: 0, y: -14, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ background: "#4DB8D4" }}
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <span
                className="text-xs tracking-wider"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  color: "rgba(77,184,212,0.8)",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontSize: "0.65rem",
                }}
              >
                Network Active
              </span>
            </motion.div>

            {/* Floating badge — bottom left */}
            <motion.div
              className="absolute -bottom-4 -left-4 flex flex-col rounded-xl px-4 py-3"
              style={{
                background: "rgba(2,12,30,0.92)",
                border: "1px solid rgba(27,63,160,0.35)",
                backdropFilter: "blur(20px)",
              }}
              initial={{ opacity: 0, y: 14, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="text-xl font-bold leading-none"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "#4DB8D4", letterSpacing: "-0.02em" }}
              >
                6+
              </span>
              <span
                className="text-[9px] tracking-widest uppercase mt-1"
                style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Major Hubs
              </span>
            </motion.div>

            {/* Red corner accent — decorative */}
            <div
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                width: 60,
                height: 60,
                borderTop: "2px solid #C8102E",
                borderLeft: "2px solid #C8102E",
                borderRadius: "36px 0 0 0",
                opacity: 0.5,
              }}
            />
            <div
              className="absolute bottom-0 right-0 pointer-events-none"
              style={{
                width: 60,
                height: 60,
                borderBottom: "2px solid #1B3FA0",
                borderRight: "2px solid #1B3FA0",
                borderRadius: "0 0 36px 0",
                opacity: 0.4,
              }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
