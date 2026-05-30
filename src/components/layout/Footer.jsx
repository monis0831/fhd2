import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden text-white">

      {/* TOP BORDER */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/10" />

      {/* BACKGROUND GLOW */}
      <div className="
        absolute
        bottom-0
        left-1/2
        -translate-x-1/2

        w-[700px]
        h-[700px]

        bg-blue-500/10

        blur-[180px]

        rounded-full
      " />

      <div className="relative max-w-7xl mx-auto px-6 py-24">

        {/* TOP SECTION */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-16
        ">

          {/* BRAND */}
          <div>

            <h2 className="
              text-3xl
              font-bold
              tracking-[0.18em]
            ">
              DENSITY
            </h2>

            <p className="
              mt-6
              text-gray-400
              leading-relaxed
            ">
              Reliable freight brokerage and modern logistics
              solutions across Canada and the United States.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="
              text-lg
              font-semibold
              mb-6
            ">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">

              <a
                href="#"
                className="
                  hover:text-white
                  transition-all duration-500
                "
              >
                Home
              </a>

              <a
                href="#"
                className="
                  hover:text-white
                  transition-all duration-500
                "
              >
                Services
              </a>

              <a
                href="#"
                className="
                  hover:text-white
                  transition-all duration-500
                "
              >
                About
              </a>

              <a
                href="#"
                className="
                  hover:text-white
                  transition-all duration-500
                "
              >
                Coverage
              </a>

              <a
                href="#"
                className="
                  hover:text-white
                  transition-all duration-500
                "
              >
                Contact
              </a>

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="
              text-lg
              font-semibold
              mb-6
            ">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-4">

                <div className="
                  w-11 h-11

                  rounded-xl

                  bg-white/5

                  border border-white/10

                  flex items-center justify-center
                ">

                  <Phone size={18} />

                </div>

                <div>

                  <p className="text-sm text-gray-500 mb-1">
                    Phone
                  </p>

                  <h4 className="text-gray-300">
                    +1-438-855-6854
                  </h4>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="
                  w-11 h-11

                  rounded-xl

                  bg-white/5

                  border border-white/10

                  flex items-center justify-center
                ">

                  <Mail size={18} />

                </div>

                <div>

                  <p className="text-sm text-gray-500 mb-1">
                    Email
                  </p>

                  <h4 className="text-gray-300">
                    info@densityfreight.com
                  </h4>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="
                  w-11 h-11

                  rounded-xl

                  bg-white/5

                  border border-white/10

                  flex items-center justify-center
                ">

                  <MapPin size={18} />

                </div>

                <div>

                  <p className="text-sm text-gray-500 mb-1">
                    Address
                  </p>

                  <h4 className="text-gray-300 leading-relaxed">
                    33 Lakeland Cres,
                    Scarborough, ON,
                    Canada
                  </h4>

                </div>

              </div>

            </div>

          </div>

          {/* BUSINESS INFO */}
          <div>

            <h3 className="
              text-lg
              font-semibold
              mb-6
            ">
              Company Info
            </h3>

            <div className="space-y-5">

              <div className="
                rounded-2xl

                border border-white/10

                bg-white/[0.03]

                backdrop-blur-md

                p-5
              ">

                <p className="text-sm text-gray-500 mb-2">
                  USDOT Number
                </p>

                <h4 className="text-xl font-semibold">
                  4464664
                </h4>

              </div>

              <div className="
                rounded-2xl

                border border-white/10

                bg-white/[0.03]

                backdrop-blur-md

                p-5
              ">

                <p className="text-sm text-gray-500 mb-2">
                  MC Authority
                </p>

                <h4 className="text-xl font-semibold">
                  1761207
                </h4>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="
          mt-20

          pt-8

          border-t border-white/10

          flex flex-col md:flex-row
          items-center
          justify-between

          gap-6
        ">

          <p className="text-gray-500 text-sm">
            © 2026 Density Freight Inc. All rights reserved.
          </p>

          <a
            href="#"
            className="
              flex items-center gap-2

              text-gray-400

              hover:text-white

              transition-all duration-500
            "
          >

            Back To Top

            <ArrowUpRight size={16} />

          </a>

        </div>

      </div>
    </footer>
  );
}