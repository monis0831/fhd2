import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function QuoteCTA() {
  return (
    <section className="relative py-32 bg-[#f5f7fa] overflow-hidden">

      {/* BACKGROUND LIGHT */}
      <div className="
        absolute
        bottom-0
        right-0

        w-[600px]
        h-[600px]

        bg-blue-500/5

        blur-[150px]

        rounded-full
      " />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* MAIN CONTAINER */}
        <div className="
          relative

          overflow-hidden

          rounded-[40px]

          bg-black

          px-8 md:px-16
          py-20

          text-white
        ">

          {/* GLOW */}
          <div className="
            absolute
            top-1/2
            left-1/2
            -translate-x-1/2
            -translate-y-1/2

            w-[700px]
            h-[700px]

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
                Let’s Move Your Freight Efficiently
              </h2>

              <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
                Connect with Density Freight Inc. for reliable
                cross-border transportation, expedited freight,
                and modern logistics coordination across North America.
              </p>

              {/* CONTACT INFO */}
              <div className="mt-12 space-y-6">

                <div className="flex items-center gap-4">

                  <div className="
                    w-14 h-14

                    rounded-2xl

                    bg-white/5

                    border border-white/10

                    flex items-center justify-center
                  ">

                    <Phone size={22} />

                  </div>

                  <div>

                    <p className="text-sm text-gray-400 mb-1">
                      Phone
                    </p>

                    <h3 className="text-lg font-semibold">
                      +1-438-855-6854
                    </h3>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="
                    w-14 h-14

                    rounded-2xl

                    bg-white/5

                    border border-white/10

                    flex items-center justify-center
                  ">

                    <Mail size={22} />

                  </div>

                  <div>

                    <p className="text-sm text-gray-400 mb-1">
                      Email
                    </p>

                    <h3 className="text-lg font-semibold">
                      info@densityfreight.com
                    </h3>

                  </div>

                </div>

                <div className="flex items-center gap-4">

                  <div className="
                    w-14 h-14

                    rounded-2xl

                    bg-white/5

                    border border-white/10

                    flex items-center justify-center
                  ">

                    <MapPin size={22} />

                  </div>

                  <div>

                    <p className="text-sm text-gray-400 mb-1">
                      Address
                    </p>

                    <h3 className="text-lg font-semibold">
                      Scarborough, Ontario, Canada
                    </h3>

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
                    className="
                      w-full

                      rounded-2xl

                      border border-white/10

                      bg-white/[0.04]

                      px-6 py-5

                      text-white
                      placeholder:text-gray-500

                      outline-none

                      focus:border-blue-400

                      transition-all duration-500
                    "
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="
                      w-full

                      rounded-2xl

                      border border-white/10

                      bg-white/[0.04]

                      px-6 py-5

                      text-white
                      placeholder:text-gray-500

                      outline-none

                      focus:border-blue-400

                      transition-all duration-500
                    "
                  />

                  <input
                    type="text"
                    placeholder="Freight Type"
                    className="
                      w-full

                      rounded-2xl

                      border border-white/10

                      bg-white/[0.04]

                      px-6 py-5

                      text-white
                      placeholder:text-gray-500

                      outline-none

                      focus:border-blue-400

                      transition-all duration-500
                    "
                  />

                  <textarea
                    rows="5"
                    placeholder="Tell us about your shipment..."
                    className="
                      w-full

                      rounded-2xl

                      border border-white/10

                      bg-white/[0.04]

                      px-6 py-5

                      text-white
                      placeholder:text-gray-500

                      outline-none

                      resize-none

                      focus:border-blue-400

                      transition-all duration-500
                    "
                  />

                  {/* BUTTON */}
                  <button className="
                    mt-2

                    flex items-center justify-center gap-3

                    bg-white
                    text-black

                    px-8 py-5

                    rounded-2xl

                    font-semibold

                    hover:bg-gray-200

                    transition-all duration-500
                  ">

                    Submit Quote Request

                    <ArrowRight size={20} />

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}