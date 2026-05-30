import { motion } from "framer-motion";

import {
  ShieldCheck,
  Globe,
  Clock3,
  Truck,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../../utils/animations";

export default function About() {

  const stats = [
    {
      icon: Globe,
      title: "North America Coverage",
      text: "Extensive freight network across Canada and the United States.",
    },
    {
      icon: ShieldCheck,
      title: "Insured Carrier Network",
      text: "Fully vetted and compliant carriers for reliable transportation.",
    },
    {
      icon: Clock3,
      title: "24/7 Dispatch Support",
      text: "Continuous operational support and shipment coordination.",
    },
    {
      icon: Truck,
      title: "Reliable Freight Operations",
      text: "Efficient logistics solutions built around modern supply chains.",
    },
  ];

  return (
    <section className="relative py-32 bg-[#f5f7fa] overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="
        absolute
        top-0
        right-0

        w-[500px]
        h-[500px]

        bg-blue-500/5

        blur-[140px]

        rounded-full
      " />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-20
          items-center
        ">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}

            variants={fadeUp}
          >

            <p className="
              uppercase
              tracking-[0.3em]
              text-sm
              text-gray-500
              mb-5
            ">
              About Us
            </p>

            <h2 className="
              text-5xl
              md:text-6xl

              font-bold

              leading-tight

              text-black
            ">
              Reliable Freight Brokerage Built For Modern Logistics
            </h2>

            <p className="
              mt-8

              text-lg

              text-gray-600

              leading-relaxed
            ">
              Density Freight Inc. is a Canadian-based freight brokerage
              company specializing in connecting shippers with trusted,
              fully insured carriers across North America.
            </p>

            <p className="
              mt-6

              text-lg

              text-gray-600

              leading-relaxed
            ">
              We are committed to delivering safe, reliable, and
              cost-effective logistics solutions while maintaining
              transparency, compliance, and exceptional customer service.
            </p>

            {/* BUTTONS */}
            <div className="
              mt-10

              flex flex-wrap

              gap-5
            ">

              <button className="
                bg-black
                text-white

                px-8 py-4

                rounded-full

                hover:bg-gray-800
                hover:scale-[1.03]

                transition-all duration-500
              ">
                Learn More
              </button>

              <button className="
                border border-black/10

                bg-white

                px-8 py-4

                rounded-full

                hover:bg-black
                hover:text-white
                hover:scale-[1.03]

                transition-all duration-500
              ">
                Contact Us
              </button>

            </div>

          </motion.div>

          {/* RIGHT GRID */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}

            variants={staggerContainer}

            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              gap-6
            "
          >

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={index}

                  variants={fadeUp}

                  className="
                    group
                    relative

                    rounded-[30px]

                    bg-white

                    border border-black/5

                    p-8

                    overflow-hidden

                    transition-all duration-700

                    hover:-translate-y-2
                    hover:shadow-[0_20px_80px_rgba(0,0,0,0.08)]
                  "
                >

                  {/* HOVER LIGHT */}
                  <div className="
                    absolute inset-0

                    opacity-0
                    group-hover:opacity-100

                    transition-all duration-700

                    bg-gradient-to-br
                    from-blue-500/[0.04]
                    to-transparent
                  " />

                  {/* ICON */}
                  <div className="
                    relative

                    w-14 h-14

                    rounded-2xl

                    bg-black

                    flex items-center justify-center

                    mb-6

                    group-hover:scale-110

                    transition-all duration-700
                  ">

                    <Icon
                      size={26}
                      className="text-white"
                    />

                  </div>

                  {/* TITLE */}
                  <h3 className="
                    relative

                    text-xl

                    font-bold

                    text-black

                    mb-4
                  ">
                    {item.title}
                  </h3>

                  {/* TEXT */}
                  <p className="
                    relative

                    text-gray-600

                    leading-relaxed
                  ">
                    {item.text}
                  </p>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </div>
    </section>
  );
}