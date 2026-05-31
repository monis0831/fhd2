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
   DATA
───────────────────────────────────────────── */

const services = [
  {
    icon: Truck,
    title: "FTL Shipping",
    description:
      "Reliable full truckload transportation solutions across North America.",
    accent: "#7dd3fc",
  },
  {
    icon: PackageCheck,
    title: "LTL Freight",
    description:
      "Efficient less-than-truckload freight services optimized for flexibility.",
    accent: "#a5b4fc",
  },
  {
    icon: Snowflake,
    title: "Reefer Transport",
    description:
      "Temperature-controlled logistics for sensitive and perishable cargo.",
    accent: "#67e8f9",
  },
  {
    icon: Container,
    title: "Flatbed Services",
    description:
      "Secure transportation solutions for oversized and industrial freight.",
    accent: "#fcd34d",
  },
  {
    icon: Clock3,
    title: "Expedited Freight",
    description:
      "Time-critical shipping built for urgent and high-priority deliveries.",
    accent: "#f87171",
  },
  {
    icon: Globe2,
    title: "Cross-Border Logistics",
    description:
      "Seamless Canada ↔ USA freight coordination and brokerage services.",
    accent: "#6ee7b7",
  },
  {
    icon: Warehouse,
    title: "Drayage Services",
    description:
      "Port and rail freight handling with dependable logistics execution.",
    accent: "#c4b5fd",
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

  const x =
    delta === 0
      ? 0
      : delta < 0
      ? delta * 95
      : delta * 60;

  const y = delta * 18;

  const scale =
    delta === 0
      ? 1
      : delta < 0
      ? 0.84
      : 0.92;

  const opacity =
    delta === 0
      ? 1
      : delta === 1
      ? 0.18
      : delta === -1
      ? 0.32
      : 0;

  const blur =
    delta === 0
      ? 0
      : Math.abs(delta) * 4;

  const rotate =
    delta < 0
      ? delta * -2.5
      : delta * -1;

  const zIndex = TOTAL - Math.abs(delta);

  return (
    <motion.div
      animate={{
        x,
        y,
        scale,
        opacity,
        rotate,
        filter: `blur(${blur}px)`,
        zIndex,
      }}
      transition={{
        duration: 0.42,
        ease: CINEMATIC,
      }}
      className="absolute w-full max-w-[680px] select-none"
      style={{
        pointerEvents: delta === 0 ? "auto" : "none",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="
          relative overflow-hidden
          rounded-[40px]
          border border-white/[0.08]
          bg-white/[0.06]
          backdrop-blur-xl
          p-12 md:p-14
          shadow-[0_40px_120px_rgba(0,0,0,0.35),0_4px_18px_rgba(0,0,0,0.15)]
        "
      >
        {/* glow */}
        <div
          className="absolute inset-0 rounded-[40px] opacity-40 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 20% 0%, ${service.accent}20 0%, transparent 65%)`,
          }}
        />

        {/* number */}
        <span className="absolute top-10 right-12 text-[11px] uppercase tracking-[0.35em] text-white/20 font-medium">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(TOTAL).padStart(2, "0")}
        </span>

        {/* icon */}
        <div className="relative mb-10">
          <div className="w-[72px] h-[72px] rounded-2xl bg-white text-black flex items-center justify-center shadow-[0_8px_32px_rgba(255,255,255,0.12)]">
            <Icon size={34} strokeWidth={1.5} />
          </div>

          <div
            className="absolute -bottom-3 left-0 h-[2px] w-10 rounded-full opacity-70"
            style={{
              backgroundColor: service.accent,
            }}
          />
        </div>

        {/* title */}
        <h3 className="relative mt-8 text-[2.6rem] md:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-white">
          {service.title}
        </h3>

        {/* desc */}
        <p className="relative mt-7 text-[1.1rem] text-white/60 leading-relaxed max-w-sm">
          {service.description}
        </p>

        {/* accent */}
        <div
          className="absolute bottom-0 left-12 right-12 h-[1px] rounded-full opacity-30"
          style={{
            background: `linear-gradient(to right, transparent, ${service.accent}, transparent)`,
          }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   DOTS
───────────────────────────────────────────── */

function ProgressDots({ active }) {
  return (
    <div className="flex items-center gap-2 mt-10">
      {services.map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === active ? 28 : 6,
            opacity: i === active ? 1 : 0.25,
          }}
          transition={{
            duration: 0.3,
          }}
          className="h-[5px] rounded-full bg-white"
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

    setTimeout(() => {
      lockedRef.current = false;
    }, 420);
  }, []);

  /* ─────────────────────────────────────────────
     WHEEL
  ───────────────────────────────────────────── */

  useEffect(() => {
    const onWheel = (e) => {
      const el = sectionRef.current;

      if (!el) return;

      const rect = el.getBoundingClientRect();

      const isPinned =
        rect.top <= 0 &&
        rect.bottom > window.innerHeight;

      if (!isPinned) return;

      const dir = e.deltaY > 0 ? 1 : -1;

      const atStart =
        dir === -1 &&
        activeRef.current === 0;

      const atEnd =
        dir === 1 &&
        activeRef.current === TOTAL - 1;

      if (atStart || atEnd) {
        if (window.lenis?.start) {
          window.lenis.start();
        }

        return;
      }

      e.preventDefault();

      if (window.lenis?.stop) {
        window.lenis.stop();
      }

      if (lockedRef.current) return;

      goTo(dir);
    };

    window.addEventListener("wheel", onWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener("wheel", onWheel);

      if (window.lenis?.start) {
        window.lenis.start();
      }
    };
  }, [goTo]);

  /* ─────────────────────────────────────────────
     KEYBOARD
  ───────────────────────────────────────────── */

  useEffect(() => {
    const onKey = (e) => {
      const el = sectionRef.current;

      if (!el) return;

      const rect = el.getBoundingClientRect();

      const isPinned =
        rect.top <= 0 &&
        rect.bottom > window.innerHeight;

      if (!isPinned) return;

      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight"
      ) {
        e.preventDefault();

        goTo(1);
      }

      if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft"
      ) {
        e.preventDefault();

        goTo(-1);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [goTo]);

  const sectionHeight = `calc(100vh + ${
    (TOTAL - 1) * SCROLL_PER_CARD
  }px)`;

  return (
    <section
      ref={sectionRef}
      style={{
        height: sectionHeight,
      }}
      className="relative bg-[#050505]"
    >
      {/* cinematic ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* top green glow */}
        <div
          className="
            absolute
            top-[-20%]
            left-[-10%]
            w-[700px]
            h-[700px]
            rounded-full
            blur-3xl
            opacity-[0.18]
          "
          style={{
            background:
              "radial-gradient(circle, rgba(16,185,129,0.22) 0%, transparent 70%)",
          }}
        />

        {/* right blue glow */}
        <div
          className="
            absolute
            top-[10%]
            right-[-10%]
            w-[600px]
            h-[600px]
            rounded-full
            blur-3xl
            opacity-[0.14]
          "
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%)",
          }}
        />

        {/* bottom amber glow */}
        <div
          className="
            absolute
            bottom-[-25%]
            left-[20%]
            w-[800px]
            h-[800px]
            rounded-full
            blur-3xl
            opacity-[0.10]
          "
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.18) 0%, transparent 70%)",
          }}
        />

      </div>

      {/* grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
        }}
      />

      {/* sticky */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* left */}
          <div className="lg:pr-8">

            <motion.p
              initial={{
                opacity: 0,
                y: 16,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
              }}
              className="uppercase tracking-[0.32em] text-[11px] text-white/40 font-medium mb-6"
            >
              Our Services
            </motion.p>

            {/* heading */}
            <motion.h2
              initial={{
                opacity: 0,
                y: 24,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
              }}
              className="relative text-5xl md:text-[3.5rem] xl:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-white"
            >
              {/* REAL BRUSH EFFECT */}
              <div
                className="
                  absolute
                  -left-6
                  top-7
                  w-[460px]
                  h-[110px]
                  bg-white
                  opacity-[0.06]
                  blur-[1px]
                  rounded-[40px]
                  rotate-[-2deg]
                "
                style={{
                  clipPath:
                    "polygon(0 25%, 6% 15%, 12% 20%, 18% 12%, 24% 18%, 30% 10%, 38% 14%, 46% 8%, 54% 12%, 62% 6%, 70% 12%, 78% 8%, 86% 16%, 94% 10%, 100% 20%, 100% 75%, 94% 82%, 88% 78%, 82% 86%, 76% 80%, 68% 88%, 60% 82%, 52% 90%, 44% 84%, 36% 92%, 28% 86%, 20% 94%, 12% 88%, 6% 92%, 0 80%)",
                }}
              />

              Freight Solutions
              <br />

              <span className="text-white/35">
                Built For Modern
              </span>

              <br />

              Logistics
            </motion.h2>

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
              className="mt-8 text-[1.05rem] leading-relaxed text-white/60 max-w-md"
            >
              Density Freight Inc. delivers reliable transportation and logistics
              solutions across Canada and the United States, designed for speed,
              safety, and operational efficiency.
            </motion.p>

            <ProgressDots active={activeIndex} />

            {/* active */}
            <motion.div
              className="mt-6 flex items-center gap-3"
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
              }}
            >
              <span className="text-[11px] uppercase tracking-[0.3em] text-white/25">
                Viewing
              </span>

              <motion.span
                key={activeIndex}
                initial={{
                  opacity: 0,
                  x: -8,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="text-[11px] uppercase tracking-[0.3em] text-white font-semibold"
              >
                {services[activeIndex].title}
              </motion.span>
            </motion.div>

          </div>

          {/* right */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
            className="
              relative
              h-[340px]
              md:h-[520px]
              flex
              items-center
              justify-center
            "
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

        {/* vignette — seamless bleed into About's background */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, #0A0C10 100%)",
          }}
        />
      </div>

      {/* section-level bottom bleed: extends 1px below so no seam appears */}
      <div
        className="absolute bottom-[-1px] left-0 right-0 h-20 pointer-events-none"
        style={{ background: "#0A0C10" }}
      />
    </section>
  );
}