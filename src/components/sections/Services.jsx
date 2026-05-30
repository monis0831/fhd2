import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useMotionValue } from "framer-motion";
import {
  Truck, PackageCheck, Snowflake, Container,
  Clock3, Globe2, Warehouse,
} from "lucide-react";

/* ─────────────────────────────────────
   DATA
───────────────────────────────────── */
const services = [
  { icon: Truck,        title: "FTL Shipping",          description: "Reliable full truckload transportation solutions across North America.",    accent: "#0ea5e9" },
  { icon: PackageCheck, title: "LTL Freight",            description: "Efficient less-than-truckload freight services optimized for flexibility.", accent: "#6366f1" },
  { icon: Snowflake,    title: "Reefer Transport",       description: "Temperature-controlled logistics for sensitive and perishable cargo.",      accent: "#22d3ee" },
  { icon: Container,    title: "Flatbed Services",       description: "Secure transportation solutions for oversized and industrial freight.",     accent: "#f59e0b" },
  { icon: Clock3,       title: "Expedited Freight",      description: "Time-critical shipping built for urgent and high-priority deliveries.",     accent: "#ef4444" },
  { icon: Globe2,       title: "Cross-Border Logistics", description: "Seamless Canada ↔ USA freight coordination and brokerage services.",       accent: "#10b981" },
  { icon: Warehouse,    title: "Drayage Services",       description: "Port and rail freight handling with dependable logistics execution.",       accent: "#8b5cf6" },
];

const TOTAL = services.length;
const EASE  = [0.25, 0.46, 0.45, 0.94];

/*
  Each card gets an equal slice of the scroll range.
  The section height = 100vh (the visible frame) + TOTAL * CARD_SCROLL_HEIGHT
  so the sticky frame is pinned for exactly that scroll distance.
  300px per card = smooth but not sluggish.
*/
const CARD_SCROLL_PX = 300;

/* ─────────────────────────────────────
   CARD  (pure, driven by scrollYProgress)
───────────────────────────────────── */
function ServiceCard({ service, index, scrollYProgress }) {
  const Icon = service.icon;

  /*
    Each card is active during its own slice [start, end] of [0, 1].
    We use a small "hold" band in the middle of each slice for full opacity.

    Input  range: [entryStart, holdStart, holdEnd, exitEnd]
    Output range for various properties below.
  */
  const sliceSize  = 1 / TOTAL;
  const entryStart = index * sliceSize;
  const holdStart  = entryStart + sliceSize * 0.15;
  const holdEnd    = entryStart + sliceSize * 0.85;
  const exitEnd    = entryStart + sliceSize;

  // Card comes from right (+120px), sits at 0, exits to left (-120px)
  const x = useTransform(
    scrollYProgress,
    [entryStart, holdStart, holdEnd, exitEnd],
    [120,        0,          0,       -120],
    { clamp: false }
  );

  // Scale: enters at 0.88, holds at 1, exits at 0.88
  const scale = useTransform(
    scrollYProgress,
    [entryStart, holdStart, holdEnd, exitEnd],
    [0.88,       1,          1,       0.88],
    { clamp: false }
  );

  // Opacity: 0 → 1 → 1 → 0
  const opacity = useTransform(
    scrollYProgress,
    [entryStart, holdStart, holdEnd, exitEnd],
    [0,          1,          1,       0],
    { clamp: false }
  );

  // z-index via a motion value trick: highest when active
  // We keep it in the stack at zIndex = TOTAL - index always (front = index 0)
  // Framer handles visual stacking correctly with the opacity/scale combo
  const zIndex = TOTAL - index;

  return (
    <motion.div
      style={{ x, scale, opacity, zIndex }}
      className="absolute w-full max-w-[680px] select-none will-change-transform"
    >
      <div className="
        relative overflow-hidden
        rounded-[40px]
        border border-black/[0.06]
        bg-[#f8fafc]
        p-12 md:p-14
        shadow-[0_32px_80px_rgba(0,0,0,0.07),0_2px_8px_rgba(0,0,0,0.04)]
      ">
        {/* ambient glow */}
        <div
          className="absolute inset-0 rounded-[40px] opacity-40 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 20% 0%, ${service.accent}18 0%, transparent 65%)` }}
        />

        {/* card counter */}
        <span className="absolute top-10 right-12 text-[11px] uppercase tracking-[0.35em] text-black/20 font-medium">
          {String(index + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
        </span>

        {/* icon */}
        <div className="relative mb-10">
          <div className="w-[72px] h-[72px] rounded-2xl bg-black flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
            <Icon size={34} className="text-white" strokeWidth={1.5} />
          </div>
          <div
            className="absolute -bottom-3 left-0 h-[2px] w-10 rounded-full opacity-70"
            style={{ backgroundColor: service.accent }}
          />
        </div>

        {/* title */}
        <h3 className="relative mt-8 text-[2.4rem] md:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-black">
          {service.title}
        </h3>

        {/* description */}
        <p className="relative mt-6 text-[1.05rem] text-gray-500 leading-relaxed max-w-sm">
          {service.description}
        </p>

        {/* bottom accent strip */}
        <div
          className="absolute bottom-0 left-12 right-12 h-[1px] rounded-full opacity-30"
          style={{ background: `linear-gradient(to right, transparent, ${service.accent}, transparent)` }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────
   PROGRESS DOTS
   Reads directly from scrollYProgress
───────────────────────────────────── */
function ProgressDots({ scrollYProgress }) {
  // Map scrollYProgress 0→1 to activeIndex 0→TOTAL-1
  const activeProgress = useTransform(scrollYProgress, [0, 1], [0, TOTAL - 0.01]);

  return (
    <div className="flex items-center gap-2 mt-10">
      {services.map((_, i) => {
        const dotWidth   = useTransform(activeProgress, [i - 0.5, i, i + 0.5], [6,  28, 6],  { clamp: false });
        const dotOpacity = useTransform(activeProgress, [i - 0.5, i, i + 0.5], [0.2, 1, 0.2], { clamp: false });
        return (
          <motion.div
            key={i}
            style={{ width: dotWidth, opacity: dotOpacity }}
            className="h-[5px] rounded-full bg-black"
          />
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────
   SECTION LABEL  (active service name)
───────────────────────────────────── */
function ActiveLabel({ scrollYProgress }) {
  const activeProgress = useTransform(scrollYProgress, [0, 1], [0, TOTAL - 0.01]);

  return (
    <div className="mt-6 flex items-center gap-3 h-5 overflow-hidden">
      <span className="text-[11px] uppercase tracking-[0.3em] text-gray-300 flex-shrink-0">Viewing</span>
      <div className="relative overflow-hidden h-full flex items-center">
        {services.map((s, i) => {
          const opacity = useTransform(activeProgress, [i - 0.4, i, i + 0.4], [0, 1, 0], { clamp: false });
          const y       = useTransform(activeProgress, [i - 0.4, i, i + 0.4], [8,  0, -8], { clamp: false });
          return (
            <motion.span
              key={s.title}
              style={{ opacity, y, position: "absolute", whiteSpace: "nowrap" }}
              className="text-[11px] uppercase tracking-[0.3em] text-black font-semibold"
            >
              {s.title}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   SCROLL HINT  (fades after first card)
───────────────────────────────────── */
function ScrollHint({ scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  return (
    <motion.div style={{ opacity }} className="mt-10 flex items-center gap-2 text-gray-300">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 2v12M8 14l-3.5-3.5M8 14l3.5-3.5"
          stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[11px] uppercase tracking-[0.3em]">Scroll to explore</span>
    </motion.div>
  );
}

/* ─────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────── */
export default function Services() {
  const sectionRef = useRef(null);

  /*
    useScroll with offset ["start start", "end end"] tracks progress
    from when the section's TOP hits the viewport TOP (0)
    to when the section's BOTTOM hits the viewport BOTTOM (1).

    This works perfectly with Lenis — Lenis updates scrollY which
    Framer Motion reads on every frame. No interception needed.
  */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /*
    Section height:
    - 100vh  = the sticky frame that's always visible
    - TOTAL * CARD_SCROLL_PX = the scroll distance to cycle all cards

    When the user reaches the bottom of this scroll distance, the
    sticky pin releases naturally and the next section scrolls in.
    No empty space because the height matches exactly.
  */
  const sectionHeight = `calc(100vh + ${TOTAL * CARD_SCROLL_PX}px)`;

  return (
    <section
      ref={sectionRef}
      style={{ height: sectionHeight }}
      className="relative bg-white"
    >
      {/* ── STICKY FRAME ── stays pinned while section scrolls beneath it */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">

        {/* subtle grain */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px 128px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── LEFT ── */}
          <div className="lg:pr-8">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
              className="uppercase tracking-[0.32em] text-[11px] text-gray-400 font-medium mb-6"
            >
              Our Services
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
              className="text-5xl md:text-[3.5rem] xl:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-black"
            >
              Freight Solutions<br />
              <span className="text-gray-300">Built For Modern</span><br />
              Logistics
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}
              className="mt-8 text-[1.05rem] leading-relaxed text-gray-500 max-w-md"
            >
              Density Freight Inc. delivers reliable transportation and logistics
              solutions across Canada and the United States, designed for speed,
              safety, and operational efficiency.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <ProgressDots scrollYProgress={scrollYProgress} />
            </motion.div>

            <ActiveLabel scrollYProgress={scrollYProgress} />
            <ScrollHint  scrollYProgress={scrollYProgress} />
          </div>

          {/* ── RIGHT: stacked cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="relative h-[520px] flex items-center justify-center"
          >
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </motion.div>

        </div>

        {/* bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
