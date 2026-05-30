import { useEffect, useState } from "react";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          scrolled
            ? `
              bg-black/10
              backdrop-blur-[8px]
              border-b border-white/[0.04]
              shadow-[0_8px_30px_rgba(0,0,0,0.08)]
              py-4
            `
            : `
              bg-transparent
              py-6
            `
        }
      `}
    >

      {/* EXTRA SMOOTH GLASS LAYER */}
      <div
        className={`
          absolute inset-0
          transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${
            scrolled
              ? "bg-white/[0.02]"
              : "bg-transparent"
          }
        `}
      />

      <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* LOGO */}
        <div className="text-white">

          <h1 className="
            text-2xl md:text-3xl
            font-bold
            tracking-[0.18em]
            transition-all duration-700
          ">
            DENSITY
          </h1>

        </div>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-10 text-white">

          <a
            href="#"
            className="
              hover:text-gray-300
              transition-all duration-500
            "
          >
            Home
          </a>

          <a
            href="#"
            className="
              hover:text-gray-300
              transition-all duration-500
            "
          >
            Services
          </a>

          <a
            href="#"
            className="
              hover:text-gray-300
              transition-all duration-500
            "
          >
            About
          </a>

          <a
            href="#"
            className="
              hover:text-gray-300
              transition-all duration-500
            "
          >
            Coverage
          </a>

          <a
            href="#"
            className="
              hover:text-gray-300
              transition-all duration-500
            "
          >
            Contact
          </a>

        </nav>

        {/* CTA BUTTON */}
        <button
          className="
            hidden md:flex
            items-center
            justify-center

            border border-white/15
            bg-white/[0.04]

            backdrop-blur-md

            text-white

            px-6 py-3
            rounded-full

            hover:bg-white
            hover:text-black

            transition-all duration-700 ease-out
          "
        >
          Get Quote
        </button>

      </div>

    </header>
  );
}