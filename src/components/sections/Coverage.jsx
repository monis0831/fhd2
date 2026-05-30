import {
  MapPinned,
  Truck,
  Globe2,
  ArrowRight,
} from "lucide-react";

export default function Coverage() {
  return (
    <section className="relative py-32 bg-black overflow-hidden text-white">

      {/* BACKGROUND GRADIENT */}
      <div className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2

        w-[900px]
        h-[900px]

        bg-blue-500/10

        blur-[180px]

        rounded-full
      " />

      {/* GRID OVERLAY */}
      <div className="
        absolute inset-0
        opacity-[0.04]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:80px_80px]
      " />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <div>

            <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-5">
              Coverage Network
            </p>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Cross-Border Freight Coverage Across North America
            </h2>

            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
              Density Freight Inc. delivers reliable freight brokerage
              and transportation coordination throughout Canada and
              the United States with trusted carrier partnerships
              and seamless logistics execution.
            </p>

            {/* STATS */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">

              <div className="
                rounded-3xl
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-md
                p-6
              ">

                <Truck
                  size={28}
                  className="mb-4 text-white"
                />

                <h3 className="text-3xl font-bold">
                  24/7
                </h3>

                <p className="mt-2 text-gray-400">
                  Dispatch Support
                </p>

              </div>

              <div className="
                rounded-3xl
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-md
                p-6
              ">

                <Globe2
                  size={28}
                  className="mb-4 text-white"
                />

                <h3 className="text-3xl font-bold">
                  CAN ↔ USA
                </h3>

                <p className="mt-2 text-gray-400">
                  Freight Coverage
                </p>

              </div>

              <div className="
                rounded-3xl
                border border-white/10
                bg-white/[0.03]
                backdrop-blur-md
                p-6
              ">

                <MapPinned
                  size={28}
                  className="mb-4 text-white"
                />

                <h3 className="text-3xl font-bold">
                  Nationwide
                </h3>

                <p className="mt-2 text-gray-400">
                  Logistics Network
                </p>

              </div>

            </div>

            {/* BUTTON */}
            <button className="
              mt-12

              flex items-center gap-3

              bg-white
              text-black

              px-8 py-4

              rounded-full

              hover:bg-gray-200

              transition-all duration-500
            ">

              Explore Coverage

              <ArrowRight size={20} />

            </button>

          </div>

          {/* RIGHT SIDE MAP MOCKUP */}
          <div className="relative">

            {/* MAIN MAP CARD */}
            <div className="
              relative

              rounded-[40px]

              border border-white/10

              bg-white/[0.03]

              backdrop-blur-xl

              overflow-hidden

              p-10

              min-h-[600px]
            ">

              {/* GLOW */}
              <div className="
                absolute
                top-1/2
                left-1/2
                -translate-x-1/2
                -translate-y-1/2

                w-[400px]
                h-[400px]

                bg-blue-500/10

                blur-[120px]

                rounded-full
              " />

              {/* MAP VISUAL */}
              <div className="
                relative
                w-full
                h-full

                flex items-center justify-center
              ">

                <div className="relative w-full h-[500px]">

                  {/* ROUTE LINES */}
                  <div className="
                    absolute top-[20%] left-[20%]
                    w-[250px] h-[2px]
                    bg-gradient-to-r from-blue-400 to-transparent
                    rotate-[15deg]
                  " />

                  <div className="
                    absolute top-[40%] left-[30%]
                    w-[220px] h-[2px]
                    bg-gradient-to-r from-blue-400 to-transparent
                    rotate-[-10deg]
                  " />

                  <div className="
                    absolute top-[60%] left-[15%]
                    w-[300px] h-[2px]
                    bg-gradient-to-r from-blue-400 to-transparent
                    rotate-[8deg]
                  " />

                  {/* PINS */}
                  <div className="
                    absolute top-[18%] left-[18%]
                    w-5 h-5
                    rounded-full
                    bg-blue-400
                    shadow-[0_0_20px_rgba(96,165,250,1)]
                  " />

                  <div className="
                    absolute top-[38%] left-[52%]
                    w-5 h-5
                    rounded-full
                    bg-white
                    shadow-[0_0_20px_rgba(255,255,255,1)]
                  " />

                  <div className="
                    absolute top-[62%] left-[40%]
                    w-5 h-5
                    rounded-full
                    bg-blue-400
                    shadow-[0_0_20px_rgba(96,165,250,1)]
                  " />

                  {/* CENTER TEXT */}
                  <div className="
                    absolute inset-0
                    flex items-center justify-center
                  ">

                    <div className="text-center">

                      <h3 className="text-4xl font-bold">
                        North America
                      </h3>

                      <p className="mt-4 text-gray-400">
                        Freight Coverage Network
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}