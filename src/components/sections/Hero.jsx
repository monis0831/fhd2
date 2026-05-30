import { motion } from "framer-motion";
import heroVideo from "../../assets/videos/hero-video.mp4";

export default function Hero() {

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 40,
    },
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
    <section className="relative h-screen overflow-hidden">

      {/* VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="
          absolute
          top-0
          left-0
          w-full
          h-full
          object-cover
        "
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="
        absolute inset-0

        bg-gradient-to-b
        from-black/40
        via-black/30
        to-black/65
      " />

      {/* FLOATING GLOW */}
      <div className="
        absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2

        w-[800px]
        h-[800px]

        bg-blue-500/10

        blur-[180px]

        rounded-full
      " />

      {/* CONTENT */}
      <div className="
        relative
        z-10
        h-full

        flex items-center
      ">

        <div className="
          max-w-7xl
          mx-auto
          px-6
          w-full
        ">

          <motion.div
            initial="hidden"
            animate="visible"
            className="
              max-w-2xl
              pt-24
            "
          >

            {/* LABEL */}
            <motion.p
              custom={0.1}
              variants={fadeUp}
              className="
                uppercase
                tracking-[0.35em]

                text-xs md:text-sm

                text-gray-300

                mb-7
              "
            >
              Density Freight Inc.
            </motion.p>

            {/* HEADING */}
            <motion.h1
              custom={0.2}
              variants={fadeUp}
              className="
                text-5xl
                md:text-7xl
                xl:text-[92px]

                font-bold

                leading-[0.95]

                tracking-[-0.04em]

                text-white
              "
            >
              Freight
              Solutions
              Across
              North America
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              custom={0.4}
              variants={fadeUp}
              className="
                mt-10

                text-lg md:text-xl

                leading-relaxed

                text-gray-300

                max-w-xl
              "
            >
              Reliable cross-border logistics, expedited freight,
              and enterprise transportation solutions designed
              for modern supply chains.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              custom={0.6}
              variants={fadeUp}
              className="
                mt-12

                flex flex-wrap
                items-center

                gap-5
              "
            >

              <button className="
                bg-white
                text-black

                px-8 py-4

                rounded-full

                font-semibold

                hover:bg-gray-200
                hover:scale-[1.03]

                transition-all duration-500
              ">
                Get Quote
              </button>

              <button className="
                border border-white/20

                bg-white/[0.04]

                backdrop-blur-md

                text-white

                px-8 py-4

                rounded-full

                font-semibold

                hover:bg-white
                hover:text-black
                hover:scale-[1.03]

                transition-all duration-500
              ">
                Contact Us
              </button>

            </motion.div>

          </motion.div>

        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2

        z-10
      ">

        <div className="
          relative

          w-[2px]
          h-20

          bg-white/20

          rounded-full

          overflow-hidden
        ">

          <motion.div
            animate={{
              y: [0, 40, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              top-0
              left-0

              w-full
              h-1/2

              bg-white
            "
          />

        </div>

      </div>

    </section>
  );
}