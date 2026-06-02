import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Truck,
  PackageCheck,
  Snowflake,
  Container,
  Clock3,
  Globe2,
  Warehouse,
} from "lucide-react";

/* ─────────────────────────────────────────────
   BRAND PALETTE
   #002868 — Deep Navy
   #1B3FA0 — Brand Blue
   #C8102E — Brand Red
   #4DB8D4 — Globe Teal
───────────────────────────────────────────── */

const services = [
  {
    icon: Truck,
    title: "FTL Shipping",
    description:
      "Reliable full truckload transportation solutions across North America.",
    accent: "#4DB8D4",
  },
  {
    icon: PackageCheck,
    title: "LTL Freight",
    description:
      "Efficient less-than-truckload freight services optimized for flexibility.",
    accent: "#1B3FA0",
  },
  {
    icon: Snowflake,
    title: "Reefer Transport",
    description:
      "Temperature-controlled logistics for sensitive and perishable cargo.",
    accent: "#4DB8D4",
  },
  {
    icon: Container,
    title: "Flatbed Services",
    description:
      "Secure transportation solutions for oversized and industrial freight.",
    accent: "#C8102E",
  },
  {
    icon: Clock3,
    title: "Expedited Freight",
    description:
      "Time-critical shipping built for urgent and high-priority deliveries.",
    accent: "#C8102E",
  },
  {
    icon: Globe2,
    title: "Cross-Border Logistics",
    description:
      "Seamless Canada ↔ USA freight coordination and brokerage services.",
    accent: "#4DB8D4",
  },
  {
    icon: Warehouse,
    title: "Drayage Services",
    description:
      "Port and rail freight handling with dependable logistics execution.",
    accent: "#1B3FA0",
  },
];

const TOTAL = services.length;
const CINEMATIC = [0.22, 1, 0.36, 1];
const SCROLL_PER_CARD = 18;

/* ─────────────────────────────────────────────
   CARD
───────────────────────────────────────────── */

function ServiceCard({ service, index, activeIndex }) {
  const Icon = service.icon;
  const delta = index - activeIndex;

  if (delta < -2 || delta > 2) return null;

  const x = delta === 0 ? 0 : delta < 0 ? delta * 95 : delta * 60;
  const y = delta * 18;
  const scale = delta === 0 ? 1 : delta < 0 ? 0.84 : 0.92;
  const opacity = delta === 0 ? 1 : delta === 1 ? 0.18 : delta === -1 ? 0.32 : 0;
  const blur = delta === 0 ? 0 : Math.abs(delta) * 4;
  const rotate = delta < 0 ? delta * -2.5 : delta * -1;
  const zIndex = TOTAL - Math.abs(delta);

  const isRed = service.accent === "#C8102E";
  const isTeal = service.accent === "#4DB8D4";

  return (
    <motion.div
      animate={{
        x, y, scale, opacity, rotate,
        filter: `blur(${blur}px)`,
        zIndex,
      }}
      transition={{ duration: 0.42, ease: CINEMATIC }}
      className="absolute w-full max-w-[680px] select-none"
      style={{ pointerEvents: delta === 0 ? "auto" : "none", transformStyle: "preserve-3d" }}
    >
      <div
        className="relative overflow-hidden rounded-[40px] p-12 md:p-14"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(24px)",
          boxShadow: `0 40px 120px rgba(0,0,0,0.4), 0 4px 18px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}
      >
        {/* accent glow from brand colour */}
        <div
          className="absolute inset-0 rounded-[40px] pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 15% 0%, ${service.accent}28 0%, transparent 60%)`,
          }}
        />

        {/* top-right navy stripe accent */}
        <div
          className="absolute top-0 right-0 w-32 h-[3px] rounded-bl-full"
          style={{
            background: `linear-gradient(to left, ${service.accent}, transparent)`,
            opacity: 0.6,
          }}
        />

        {/* card number */}
        <span
          className="absolute top-10 right-12 text-[11px] uppercase tracking-[0.35em] font-medium"
          style={{ color: "rgba(255,255,255,0.18)" }}
        >
          {String(index + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
        </span>

        {/* icon box */}
        <div className="relative mb-10">
          <div
            className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center"
            style={{
              background: isRed
                ? "rgba(200,16,46,0.15)"
                : isTeal
                ? "rgba(77,184,212,0.15)"
                : "rgba(27,63,160,0.20)",
              border: `1px solid ${service.accent}40`,
              boxShadow: `0 8px 32px ${service.accent}20`,
            }}
          >
            <Icon size={34} strokeWidth={1.5} color={service.accent} />
          </div>

          {/* accent underline */}
          <div
            className="absolute -bottom-3 left-0 h-[2px] w-10 rounded-full"
            style={{ backgroundColor: service.accent, opacity: 0.8 }}
          />
        </div>

        {/* title */}
        <h3
          className="relative mt-8 font-bold tracking-[-0.04em] leading-[1.05] text-white"
          style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)" }}
        >
          {service.title}
        </h3>

        {/* description */}
        <p
          className="relative mt-6 text-[1.05rem] leading-relaxed max-w-sm"
          style={{ color: "rgba(255,255,255,0.58)" }}
        >
          {service.description}
        </p>

        {/* bottom accent line */}
        <div
          className="absolute bottom-0 left-12 right-12 h-[1px] rounded-full"
          style={{
            background: `linear-gradient(to right, transparent, ${service.accent}60, transparent)`,
          }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   PROGRESS DOTS — brand red active
───────────────────────────────────────────── */

function ProgressDots({ active }) {
  return (
    <div className="flex items-center gap-2 mt-10">
      {services.map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === active ? 28 : 6,
            opacity: i === active ? 1 : 0.22,
            backgroundColor: i === active ? "#C8102E" : "#ffffff",
          }}
          transition={{ duration: 0.3 }}
          className="h-[5px] rounded-full"
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */

export default function Services() {
  const sectionRef = useRef(null);
  const activeRef = useRef(0);
  const lockedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((dir) => {
    if (lockedRef.current) return;
    const next = activeRef.current + dir;
    if (next < 0 || next >= TOTAL) return;
    lockedRef.current = true;
    activeRef.current = next;
    setActiveIndex(next);
    setTimeout(() => { lockedRef.current = false; }, 420);
  }, []);

  useEffect(() => {
    const onWheel = (e) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const isPinned = rect.top <= 0 && rect.bottom > window.innerHeight;
      if (!isPinned) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const atStart = dir === -1 && activeRef.current === 0;
      const atEnd = dir === 1 && activeRef.current === TOTAL - 1;
      if (atStart || atEnd) {
        if (window.lenis?.start) window.lenis.start();
        return;
      }
      e.preventDefault();
      if (window.lenis?.stop) window.lenis.stop();
      if (lockedRef.current) return;
      goTo(dir);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [goTo]);

  useEffect(() => {
    const onKey = (e) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const isPinned = rect.top <= 0 && rect.bottom > window.innerHeight;
      if (!isPinned) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); goTo(1); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); goTo(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  const sectionHeight = `calc(100vh + ${(TOTAL - 1) * SCROLL_PER_CARD}px)`;

  return (
    <section
      ref={sectionRef}
      style={{ height: sectionHeight, background: "#02061A" }}
      className="relative"
    >
      {/* ── AMBIENT BACKGROUND — brand colours only ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* top-left — brand blue glow */}
        <div
          className="absolute top-[-15%] left-[-10%] w-[700px] h-[700px] rounded-full blur-3xl opacity-[0.22]"
          style={{ background: "radial-gradient(circle, rgba(27,63,160,0.35) 0%, transparent 70%)" }}
        />

        {/* right — deep navy bloom */}
        <div
          className="absolute top-[5%] right-[-12%] w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.18]"
          style={{ background: "radial-gradient(circle, rgba(0,40,104,0.40) 0%, transparent 70%)" }}
        />

        {/* bottom-center — teal pulse */}
        <div
          className="absolute bottom-[-20%] left-[25%] w-[700px] h-[700px] rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "radial-gradient(circle, rgba(77,184,212,0.25) 0%, transparent 70%)" }}
        />

        {/* bottom-left — red ember */}
        <div
          className="absolute bottom-[5%] left-[-5%] w-[400px] h-[400px] rounded-full blur-3xl opacity-[0.12]"
          style={{ background: "radial-gradient(circle, rgba(200,16,46,0.30) 0%, transparent 70%)" }}
        />

      </div>

      {/* grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
        }}
      />

      {/* ── STICKY CONTENT ── */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── LEFT ── */}
          <div className="lg:pr-8">

            {/* eyebrow label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-7"
            >
              <span
                className="w-5 h-px"
                style={{ background: "#C8102E" }}
              />
              <span
                className="uppercase tracking-[0.32em] text-[11px] font-semibold"
                style={{ color: "#C8102E" }}
              >
                Our Services
              </span>
            </motion.div>

            {/* heading */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative font-bold leading-[0.95] tracking-[-0.05em] text-white"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
            >
              {/* brush highlight — brand blue tint */}
              <div
                className="absolute -left-6 top-7 w-[460px] h-[110px] opacity-[0.07] blur-[1px] rounded-[40px] rotate-[-2deg]"
                style={{
                  background: "#1B3FA0",
                  clipPath:
                    "polygon(0 25%, 6% 15%, 12% 20%, 18% 12%, 24% 18%, 30% 10%, 38% 14%, 46% 8%, 54% 12%, 62% 6%, 70% 12%, 78% 8%, 86% 16%, 94% 10%, 100% 20%, 100% 75%, 94% 82%, 88% 78%, 82% 86%, 76% 80%, 68% 88%, 60% 82%, 52% 90%, 44% 84%, 36% 92%, 28% 86%, 20% 94%, 12% 88%, 6% 92%, 0 80%)",
                }}
              />

              Freight Solutions
              <br />
              <span style={{ color: "rgba(77,184,212,0.5)" }}>
                Built For Modern
              </span>
              <br />
              Logistics
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-8 text-[1.05rem] leading-relaxed max-w-md"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              Density Freight Inc. delivers reliable transportation and logistics
              solutions across Canada and the United States, designed for speed,
              safety, and operational efficiency.
            </motion.p>

            {/* progress dots — red active */}
            <ProgressDots active={activeIndex} />

            {/* viewing label */}
            <motion.div
              className="mt-6 flex items-center gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span
                className="text-[11px] uppercase tracking-[0.3em]"
                style={{ color: "rgba(255,255,255,0.22)" }}
              >
                Viewing
              </span>
              <motion.span
                key={activeIndex}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="text-[11px] uppercase tracking-[0.3em] font-semibold"
                style={{ color: "#4DB8D4" }}
              >
                {services[activeIndex].title}
              </motion.span>
            </motion.div>

          </div>

          {/* ── RIGHT — card stack ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[340px] md:h-[520px] flex items-center justify-center"
          >
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
                activeIndex={activeIndex}
              />
            ))}
          </motion.div>

        </div>

        {/* bottom vignette */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, #02061A 100%)",
          }}
        />

      </div>

      {/* section bottom bleed */}
      <div
        className="absolute bottom-[-1px] left-0 right-0 h-20 pointer-events-none"
        style={{ background: "#02061A" }}
      />

    </section>
  );
}
