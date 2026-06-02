/**
 * FONTS — add this to your index.html <head> (or global CSS @import):
 *
 * <link rel="preconnect" href="https://fonts.googleapis.com" />
 * <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
 * <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
 *
 * tailwind.config.js — extend fontFamily:
 *   fontFamily: {
 *     display: ['"Playfair Display"', 'Georgia', 'serif'],
 *     sans:    ['Inter', 'system-ui', 'sans-serif'],
 *   }
 *
 * tailwind.config.js — extend colors:
 *   colors: {
 *     brand: {
 *       blue:  '#1B3FA0',
 *       red:   '#C8102E',
 *       navy:  '#002868',
 *       teal:  '#4DB8D4',
 *     }
 *   }
 */

import { motion } from "framer-motion";
import heroVideo from "../../assets/videos/hero-video.mp4";

export default function Hero() {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section className="relative h-screen overflow-hidden font-sans">

      {/* VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* OVERLAY — neutral dark scrim so text is readable over the video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.30) 50%, rgba(0,0,0,0.60) 100%)",
        }}
      />

      {/* RED ACCENT GLOW — bottom-left warm punch */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 0% 100%, rgba(200,16,46,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">

          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-3xl pt-24"
          >

            {/* BRAND BADGE */}
            <motion.div
              custom={0.05}
              variants={fadeUp}
              className="inline-flex items-center gap-3 mb-8"
            >
              {/* Red accent pill */}
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.28em]"
                style={{
                  background: "rgba(200,16,46,0.18)",
                  border: "1px solid rgba(200,16,46,0.45)",
                  color: "#f87171",
                }}
              >
                {/* small dot */}
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "#C8102E" }}
                />
                Density Freight Inc.
              </span>

              {/* thin rule */}
              <span
                className="hidden md:block w-10 h-px"
                style={{ background: "rgba(77,184,212,0.5)" }}
              />
            </motion.div>

            {/* HEADING */}
            <motion.h1
              custom={0.2}
              variants={fadeUp}
              className="font-display font-extrabold leading-[1] tracking-[-0.025em] text-white [text-wrap:balance]"
              style={{ fontSize: "clamp(48px, 7vw, 96px)" }}
            >
              Freight{" "}
              <span
                style={{
                  WebkitTextStroke: "2px #4DB8D4",
                  color: "transparent",
                }}
              >
                Solutions
              </span>
              <br />
              Across North America
            </motion.h1>

            {/* DIVIDER — brand red line */}
            <motion.div
              custom={0.35}
              variants={fadeUp}
              className="flex items-center gap-4 mt-10"
            >
              <span
                className="block h-[2px] w-12 rounded-full flex-shrink-0"
                style={{ background: "#C8102E" }}
              />
              <span
                className="block h-px flex-1 max-w-[180px]"
                style={{ background: "rgba(255,255,255,0.12)" }}
              />
            </motion.div>

            {/* DESCRIPTION */}
            <motion.p
              custom={0.45}
              variants={fadeUp}
              className="mt-7 font-sans font-normal text-base md:text-lg leading-[1.8] max-w-lg"
              style={{ color: "rgba(255,255,255,0.72)" }}
            >
              Reliable cross-border logistics, expedited freight,
              and enterprise transportation solutions designed
              for modern supply chains.
            </motion.p>

            {/* STATS ROW */}
            <motion.div
              custom={0.55}
              variants={fadeUp}
              className="mt-10 flex items-center gap-8"
            >
              {[
                { value: "10+", label: "Years experience" },
                { value: "48h", label: "Cross-border delivery" },
                { value: "500+", label: "Enterprise clients" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span
                    className="font-display font-bold text-2xl md:text-3xl leading-none"
                    style={{ color: "#4DB8D4" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="font-sans text-[11px] uppercase tracking-[0.2em]"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* BUTTONS */}
            <motion.div
              custom={0.65}
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              {/* Primary CTA — brand red */}
              <button
                className="font-sans font-semibold text-sm tracking-wide px-8 py-[14px] rounded-full transition-all duration-500 hover:scale-[1.03]"
                style={{
                  background: "#C8102E",
                  color: "#ffffff",
                  boxShadow: "0 0 0 0 rgba(200,16,46,0)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#a50d25";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(200,16,46,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#C8102E";
                  e.currentTarget.style.boxShadow = "0 0 0 0 rgba(200,16,46,0)";
                }}
              >
                Get a Quote
              </button>

              {/* Secondary CTA — outlined brand blue */}
              <button
                className="font-sans font-medium text-sm tracking-wide px-8 py-[14px] rounded-full transition-all duration-500 hover:scale-[1.03]"
                style={{
                  background: "rgba(27,63,160,0.18)",
                  border: "1px solid rgba(77,184,212,0.35)",
                  color: "#ffffff",
                  backdropFilter: "blur(12px)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(77,184,212,0.2)";
                  e.currentTarget.style.borderColor = "rgba(77,184,212,0.7)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(27,63,160,0.18)";
                  e.currentTarget.style.borderColor = "rgba(77,184,212,0.35)";
                }}
              >
                Contact Us
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* BOTTOM — brand stripe accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] z-10"
        style={{
          background: "linear-gradient(to right, #002868, #1B3FA0, #C8102E, #1B3FA0, #002868)",
        }}
      />

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div
          className="relative w-[2px] h-16 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.15)" }}
        >
          <motion.div
            animate={{ y: [0, 32, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 rounded-full"
            style={{ background: "#4DB8D4" }}
          />
        </div>
      </div>

    </section>
  );
}
