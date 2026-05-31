import { useState } from "react";
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
} from "lucide-react";

/* ── Truck SVG ── */
function TruckIcon({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size * 0.6}
      viewBox="0 0 64 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Trailer */}
      <rect x="0" y="4" width="40" height="24" rx="3" fill="#1a1a1a" stroke="#333" strokeWidth="1.2" />
      {/* Cab */}
      <path d="M40 10 L40 28 L58 28 L58 18 L50 10 Z" fill="#111" stroke="#333" strokeWidth="1.2" />
      {/* Cab window */}
      <path d="M42 12 L42 20 L55 20 L55 18 L48 12 Z" fill="#2a4a6b" stroke="#1e3a5f" strokeWidth="0.8" />
      {/* Exhaust pipe */}
      <rect x="50" y="4" width="3" height="8" rx="1" fill="#222" />
      {/* Exhaust smoke dots */}
      <circle cx="51.5" cy="2" r="1.2" fill="#555" opacity="0.6" />
      <circle cx="53" cy="0.5" r="0.8" fill="#444" opacity="0.4" />
      {/* Wheels */}
      <circle cx="12" cy="30" r="7" fill="#222" stroke="#555" strokeWidth="1.5" />
      <circle cx="12" cy="30" r="3" fill="#444" />
      <circle cx="30" cy="30" r="7" fill="#222" stroke="#555" strokeWidth="1.5" />
      <circle cx="30" cy="30" r="3" fill="#444" />
      <circle cx="50" cy="30" r="7" fill="#222" stroke="#555" strokeWidth="1.5" />
      <circle cx="50" cy="30" r="3" fill="#444" />
      {/* Road stripe */}
      <rect x="0" y="36" width="64" height="2" rx="1" fill="#333" opacity="0.5" />
    </svg>
  );
}

/* ── Animated Submit Button ── */
function SubmitButton() {
  const [phase, setPhase] = useState("idle"); // idle | driving | done

  const handleClick = () => {
    if (phase !== "idle") return;
    setPhase("driving");
    setTimeout(() => setPhase("done"), 2200);
    setTimeout(() => setPhase("idle"), 4000);
  };

  return (
    <button
      onClick={handleClick}
      disabled={phase === "driving"}
      className="
        mt-2
        relative
        w-full
        flex items-center justify-center gap-3
        px-8 py-5
        rounded-2xl
        font-semibold
        overflow-hidden
        transition-all duration-500
        select-none
      "
      style={{
        background: phase === "done" ? "#16a34a" : "#ffffff",
        color: phase === "done" ? "#fff" : "#000",
        cursor: phase === "driving" ? "not-allowed" : "pointer",
      }}
    >
      {/* Road track — visible during driving */}
      {phase === "driving" && (
        <span
          className="absolute bottom-[14px] left-0 w-full h-[2px] rounded-full"
          style={{ background: "linear-gradient(to right, transparent, #d1d5db 20%, #d1d5db 80%, transparent)" }}
        />
      )}

      {/* Dashed center line of road */}
      {phase === "driving" && (
        <span
          className="absolute bottom-[14px] left-0 w-full h-[2px]"
          style={{
            backgroundImage: "repeating-linear-gradient(to right, #9ca3af 0, #9ca3af 12px, transparent 12px, transparent 24px)",
            animation: "roadScroll 0.35s linear infinite",
          }}
        />
      )}

      {/* Truck — drives left→right */}
      {phase === "driving" && (
        <span
          className="absolute"
          style={{
            bottom: "8px",
            animation: "truckDrive 2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
          }}
        >
          <TruckIcon size={34} />
        </span>
      )}

      {/* Label */}
      <span
        className="relative flex items-center gap-3 transition-all duration-300"
        style={{
          opacity: phase === "driving" ? 0 : 1,
          transform: phase === "driving" ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        {phase === "done" ? (
          <>
            <CheckCircle size={20} />
            Quote Submitted!
          </>
        ) : (
          <>
            Submit Quote Request
            <ArrowRight size={20} />
          </>
        )}
      </span>

      {/* Keyframes injected once */}
      <style>{`
        @keyframes truckDrive {
          0%   { left: -80px; opacity: 1; }
          85%  { left: calc(100% + 10px); opacity: 1; }
          100% { left: calc(100% + 10px); opacity: 0; }
        }
        @keyframes roadScroll {
          from { background-position: 0 0; }
          to   { background-position: -24px 0; }
        }
      `}</style>
    </button>
  );
}

export default function QuoteCTA() {
  return (
    <section className="relative py-32 bg-[#f5f7fa] overflow-hidden">

      {/* BACKGROUND LIGHT */}
      <div className="
        absolute bottom-0 right-0
        w-[600px] h-[600px]
        bg-blue-500/5
        blur-[150px]
        rounded-full
      " />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* MAIN CONTAINER */}
        <div className="
          relative overflow-hidden
          rounded-[40px]
          bg-black
          px-8 md:px-16
          py-20
          text-white
        ">

          {/* GLOW */}
          <div className="
            absolute top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[700px] h-[700px]
            bg-blue-500/10
            blur-[180px]
            rounded-full
          " />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            {/* LEFT SIDE */}
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-5">
                Request A Quote
              </p>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Let's Move Your Freight Efficiently
              </h2>
              <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
                Connect with Density Freight Inc. for reliable
                cross-border transportation, expedited freight,
                and modern logistics coordination across North America.
              </p>

              {/* CONTACT INFO */}
              <div className="mt-12 space-y-6">

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Phone</p>
                    <h3 className="text-lg font-semibold">+1-438-855-6854</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email</p>
                    <h3 className="text-lg font-semibold">info@densityfreight.com</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Address</p>
                    <h3 className="text-lg font-semibold">Scarborough, Ontario, Canada</h3>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div>
              <div className="
                rounded-[36px]
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-8 md:p-10
              ">
                <div className="grid grid-cols-1 gap-6">

                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-white placeholder:text-gray-500 outline-none focus:border-blue-400 transition-all duration-500"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-white placeholder:text-gray-500 outline-none focus:border-blue-400 transition-all duration-500"
                  />

                  <input
                    type="text"
                    placeholder="Freight Type"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-white placeholder:text-gray-500 outline-none focus:border-blue-400 transition-all duration-500"
                  />

                  <textarea
                    rows="5"
                    placeholder="Tell us about your shipment..."
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-white placeholder:text-gray-500 outline-none resize-none focus:border-blue-400 transition-all duration-500"
                  />

                  <SubmitButton />

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
