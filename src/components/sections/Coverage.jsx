import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, animate } from "framer-motion";
import {
  MapPinned,
  Truck,
  Globe2,
  ArrowRight,
} from "lucide-react";

/* ───────────────────────────────────────────────
   ANIMATED COUNTER
─────────────────────────────────────────────── */
function AnimatedStat({ value, suffix = "", prefix = "" }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || isNaN(Number(value))) return;
    const controls = animate(0, Number(value), {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toString()),
    });
    return controls.stop;
  }, [inView, value]);

  if (isNaN(Number(value))) {
    return <span ref={ref}>{value}</span>;
  }
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

/* ───────────────────────────────────────────────
   SVG NORTH AMERICA MAP — custom drawn
─────────────────────────────────────────────── */
function NorthAmericaMap() {
  const paths = {
    canada: "M120 30 L180 18 L260 22 L320 35 L340 60 L310 85 L280 78 L240 90 L200 82 L160 95 L130 88 L105 70 Z",
    usa:    "M130 95 L160 95 L200 88 L240 95 L280 85 L310 90 L320 140 L300 175 L260 180 L220 175 L180 180 L145 170 L120 145 L115 115 Z",
    mexico: "M145 175 L180 185 L220 180 L255 185 L240 215 L210 225 L180 218 L155 205 Z",
  };

  const routePoints = [
    { id: "toronto",    x: 240, y: 88,  label: "Toronto",    color: "#e2c27d" },
    { id: "chicago",    x: 215, y: 118, label: "Chicago",    color: "#e2c27d" },
    { id: "newyork",    x: 268, y: 112, label: "New York",   color: "#c4a882" },
    { id: "houston",    x: 200, y: 160, label: "Houston",    color: "#e2c27d" },
    { id: "vancouver",  x: 128, y: 72,  label: "Vancouver",  color: "#e2c27d" },
    { id: "losangeles", x: 140, y: 145, label: "LA",         color: "#c4a882" },
  ];

  const routes = [
    { from: "toronto",   to: "chicago" },
    { from: "chicago",   to: "houston" },
    { from: "toronto",   to: "newyork" },
    { from: "vancouver", to: "chicago" },
    { from: "chicago",   to: "losangeles" },
    { from: "houston",   to: "losangeles" },
  ];

  const getPoint = (id) => routePoints.find(p => p.id === id);

  const [hoveredPin, setHoveredPin] = useState(null);

  return (
    <svg
      viewBox="80 15 290 230"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e2c27d" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#e2c27d" stopOpacity="0" />
        </radialGradient>
        <filter id="pinGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="routeGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e2c27d" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#e2c27d" stopOpacity="0.1" />
        </linearGradient>
        <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="3" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#e2c27d" opacity="0.7" />
        </marker>
      </defs>

      {/* Background continent glow */}
      <ellipse cx="220" cy="130" rx="130" ry="100" fill="url(#mapGlow)" />

      {/* Canada */}
      <motion.path
        d={paths.canada}
        fill="#1a1209"
        stroke="#e2c27d"
        strokeWidth="1"
        strokeOpacity="0.3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        whileHover={{ fill: "#211a0a", strokeOpacity: 0.6 }}
      />
      {/* USA */}
      <motion.path
        d={paths.usa}
        fill="#150f06"
        stroke="#e2c27d"
        strokeWidth="1"
        strokeOpacity="0.3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
        whileHover={{ fill: "#1c1408", strokeOpacity: 0.6 }}
      />
      {/* Mexico */}
      <motion.path
        d={paths.mexico}
        fill="#110c04"
        stroke="#e2c27d"
        strokeWidth="0.8"
        strokeOpacity="0.2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
      />

      {/* Border line CAN / USA */}
      <motion.line
        x1="120" y1="95" x2="310" y2="90"
        stroke="#e2c27d" strokeWidth="0.8" strokeOpacity="0.25"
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
            stroke="#e2c27d"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinecap="round"
            filter="url(#routeGlow)"
            markerEnd="url(#arrowhead)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}

      {/* Animated pulse rings on each pin */}
      {routePoints.map((pin, i) => (
        <g key={pin.id}>
          {hoveredPin === pin.id && (
            <>
              <motion.circle
                cx={pin.x} cy={pin.y} r="16"
                fill="none" stroke="#e2c27d" strokeWidth="1"
                initial={{ scale: 0.5, opacity: 0.8 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
              />
              <motion.circle
                cx={pin.x} cy={pin.y} r="10"
                fill="none" stroke="#e2c27d" strokeWidth="1"
                initial={{ scale: 0.5, opacity: 0.6 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.3, repeat: Infinity }}
                style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
              />
            </>
          )}

          {/* Static pulse */}
          <motion.circle
            cx={pin.x} cy={pin.y} r="8"
            fill="none" stroke="#e2c27d" strokeWidth="0.8"
            initial={{ scale: 1, opacity: 0.4 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 2, delay: i * 0.35, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: `${pin.x}px ${pin.y}px` }}
          />

          {/* Pin dot */}
          <motion.circle
            cx={pin.x} cy={pin.y} r="4.5"
            fill={pin.color}
            filter="url(#pinGlow)"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.12, type: "spring", stiffness: 260 }}
            onHoverStart={() => setHoveredPin(pin.id)}
            onHoverEnd={() => setHoveredPin(null)}
            style={{ cursor: "pointer" }}
            whileHover={{ r: 6 }}
          />

          {/* Label */}
          <motion.text
            x={pin.x + 7} y={pin.y + 1}
            fontSize="6" fill="#e2c27d" opacity="0.7"
            fontFamily="'DM Serif Display', Georgia, serif"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: hoveredPin === pin.id ? 1 : 0.7 }}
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

/* ───────────────────────────────────────────────
   STAT CARD
─────────────────────────────────────────────── */
function StatCard({ icon: Icon, headline, sub, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative group overflow-hidden rounded-2xl border border-[#e2c27d]/10 bg-[#0d0900]/60 backdrop-blur-md p-6 cursor-default"
      style={{ boxShadow: hovered ? "0 0 40px rgba(226,194,125,0.08)" : "none", transition: "box-shadow 0.5s" }}
    >
      {/* top edge glow on hover */}
      <div className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#e2c27d]/60 to-transparent transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-0"}`} />

      {/* Icon */}
      <motion.div animate={{ rotate: hovered ? 8 : 0, scale: hovered ? 1.15 : 1 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
        <Icon size={26} className="mb-4 text-[#e2c27d]" />
      </motion.div>

      <h3 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
        {headline}
      </h3>
      <p className="mt-1.5 text-sm text-[#8a7560]">{sub}</p>
    </motion.div>
  );
}

/* ───────────────────────────────────────────────
   MAIN COMPONENT
─────────────────────────────────────────────── */
export default function Coverage() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  // Parallax layers
  const bgY    = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY  = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const mapY   = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const springBgY   = useSpring(bgY,   { stiffness: 60, damping: 20 });
  const springTextY = useSpring(textY, { stiffness: 60, damping: 20 });
  const springMapY  = useSpring(mapY,  { stiffness: 60, damping: 20 });

  // Button hover
  const [btnHover, setBtnHover] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden text-white"
      style={{ background: "#080500" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* ── PARALLAX BACKGROUND LAYERS ─────────────────── */}
      <motion.div style={{ y: springBgY }} className="absolute inset-0 pointer-events-none">
        {/* Deep amber haze */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(180,120,30,0.09) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        {/* Right edge glow */}
        <div className="absolute top-[30%] right-[-5%] w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(226,194,125,0.06) 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        {/* Fine grid */}
        <div className="absolute inset-0 opacity-[0.028]"
          style={{
            backgroundImage: "linear-gradient(to right,#e2c27d 1px,transparent 1px),linear-gradient(to bottom,#e2c27d 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Diagonal vignette */}
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, transparent 60%, rgba(0,0,0,0.5) 100%)" }}
        />
      </motion.div>

      {/* ── FLOATING PARTICLES ────────────────────────── */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#e2c27d]"
          style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.4, 0],
            y: [0, -(30 + Math.random() * 40)],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* ── MAIN GRID ─────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── LEFT CONTENT ─────────────────────────── */}
          <motion.div style={{ y: springTextY }}>

            {/* Eyebrow */}
            <motion.p
              className="flex items-center gap-3 uppercase tracking-[0.35em] text-xs text-[#8a7560] mb-6"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="inline-block h-[1px] bg-[#e2c27d]/50"
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
              Coverage Network
            </motion.p>

            {/* Heading — word by word reveal */}
            <div style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              {["Cross-Border", "Freight Coverage", "Across North America"].map((line, li) => (
                <motion.div
                  key={li}
                  className="overflow-hidden"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0 }}
                >
                  <motion.h2
                    className={`block leading-[1.1] font-normal ${li === 1 ? "text-[#e2c27d] italic" : "text-white"}`}
                    style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", textWrap: "balance" }}
                    initial={{ y: 80 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, delay: 0.1 + li * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.h2>
                </motion.div>
              ))}
            </div>

            {/* Animated separator */}
            <motion.div
              className="flex items-center gap-3 my-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="h-[1px] bg-gradient-to-r from-[#e2c27d]/50 to-transparent"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="w-1.5 h-1.5 rounded-full bg-[#e2c27d]/60" />
            </motion.div>

            {/* Body */}
            <motion.p
              className="text-base leading-relaxed max-w-lg"
              style={{ color: "#7a6a55", fontFamily: "'Lora', Georgia, serif" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Density Freight Inc. delivers reliable freight brokerage
              and transportation coordination throughout Canada and
              the United States — with trusted carrier partnerships
              and seamless logistics execution.
            </motion.p>

            {/* STAT CARDS */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard icon={Truck}    headline="24/7"      sub="Dispatch Support"       delay={0.5} />
              <StatCard icon={Globe2}   headline="CAN ↔ USA" sub="Freight Coverage"        delay={0.65} />
              <StatCard icon={MapPinned} headline="Nationwide" sub="Logistics Network"    delay={0.8} />
            </div>

            {/* CTA BUTTON */}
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
                className="relative flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 text-sm font-medium tracking-wide transition-all duration-500"
                style={{
                  border: "1px solid rgba(226,194,125,0.35)",
                  color: btnHover ? "#080500" : "#e2c27d",
                  background: btnHover ? "#e2c27d" : "transparent",
                  boxShadow: btnHover ? "0 0 40px rgba(226,194,125,0.25)" : "none",
                  fontFamily: "'Lora', Georgia, serif",
                  letterSpacing: "0.08em",
                }}
              >
                {/* Fill sweep */}
                <span
                  className="absolute inset-0 -translate-x-full transition-transform duration-500 ease-out rounded-full"
                  style={{
                    background: "#e2c27d",
                    transform: btnHover ? "translateX(0)" : "translateX(-100%)",
                  }}
                />
                <span className="relative">Explore Coverage</span>
                <motion.span
                  className="relative"
                  animate={{ x: btnHover ? 4 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </button>
            </motion.div>
          </motion.div>

          {/* ── RIGHT MAP PANEL ───────────────────────── */}
          <motion.div style={{ y: springMapY }} className="relative">

            {/* Outer glow ring */}
            <div
              className="absolute inset-[-2px] rounded-[40px] pointer-events-none"
              style={{ background: "linear-gradient(135deg, rgba(226,194,125,0.15), transparent 60%, rgba(226,194,125,0.08))", borderRadius: 40 }}
            />

            {/* Card */}
            <motion.div
              className="relative overflow-hidden"
              style={{ borderRadius: 36, border: "1px solid rgba(226,194,125,0.12)", background: "rgba(12,9,3,0.8)", backdropFilter: "blur(24px)" }}
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top bar */}
              <div className="flex items-center gap-2 px-6 py-4 border-b border-[#e2c27d]/10">
                <div className="w-2.5 h-2.5 rounded-full bg-[#e2c27d]/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#e2c27d]/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#e2c27d]/12" />
                <span className="ml-auto text-[10px] tracking-[0.25em] text-[#e2c27d]/30 uppercase">Live Network</span>
                {/* Blinking dot */}
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-[#e2c27d]"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              </div>

              {/* Inner ambient glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[280px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(ellipse, rgba(180,120,30,0.07) 0%, transparent 70%)", filter: "blur(30px)" }}
              />

              {/* Map */}
              <div className="relative p-4 h-[480px]">
                <NorthAmericaMap />
              </div>

              {/* Footer labels */}
              <div className="flex items-center justify-between px-6 pb-5 border-t border-[#e2c27d]/08 pt-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#e2c27d]" style={{ boxShadow: "0 0 8px rgba(226,194,125,0.8)" }} />
                  <span className="text-[10px] text-[#8a7560] tracking-widest uppercase">Active Routes</span>
                </div>
                <span className="text-[10px] text-[#8a7560]/50 tracking-wider">CAN ↔ USA Corridor</span>
              </div>
            </motion.div>

            {/* Floating badge — top right of map */}
            <motion.div
              className="absolute -top-4 -right-4 flex items-center gap-2 rounded-xl border border-[#e2c27d]/20 bg-[#0d0900]/90 px-4 py-2.5 backdrop-blur-xl"
              initial={{ opacity: 0, y: -12, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <span className="text-xs text-[#e2c27d]/70 tracking-wider" style={{ fontFamily: "'Lora', Georgia, serif" }}>
                Network Active
              </span>
            </motion.div>

            {/* Floating badge — bottom left */}
            <motion.div
              className="absolute -bottom-4 -left-4 flex flex-col rounded-xl border border-[#e2c27d]/15 bg-[#0d0900]/90 px-4 py-3 backdrop-blur-xl"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-lg font-bold text-[#e2c27d]" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>6+</span>
              <span className="text-[10px] text-[#8a7560] tracking-widest uppercase mt-0.5">Major Hubs</span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
