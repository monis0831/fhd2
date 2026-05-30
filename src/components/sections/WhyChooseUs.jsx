import { motion } from "framer-motion";

import {
  Shield,
  BadgeCheck,
  Headphones,
  DollarSign,
  Truck,
  Route,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../../utils/animations";

const features = [
  {
    icon: Truck,
    title: "Extensive Carrier Network",
    description:
      "Access to trusted transportation partners across Canada and the United States.",
  },
  {
    icon: Shield,
    title: "Safety & Compliance",
    description:
      "Strict due diligence processes to ensure secure and compliant freight operations.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description:
      "Dedicated shipment coordination and operational support whenever you need it.",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description:
      "Efficient logistics solutions optimized for both performance and cost-effectiveness.",
  },
  {
    icon: Route,
    title: "Cross-Border Expertise",
    description:
      "Reliable Canada ↔ USA freight brokerage with seamless transportation coordination.",
  },
  {
    icon: BadgeCheck,
    title: "Reliable Service Execution",
    description:
      "Modern logistics workflows designed for consistency, speed, and transparency.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-32 bg-white overflow-hidden">

      {/* BACKGROUND LIGHT */}
      <div className="
        absolute
        bottom-0
        left-0

        w-[500px]
        h-[500px]

        bg-blue-500/5

        blur-[140px]

        rounded-full
      " />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}

          variants={fadeUp}

          className="max-w-3xl mb-20"
        >

          <p className="
            uppercase
            tracking-[0.3em]
            text-sm
            text-gray-500
            mb-5
          ">
            Why Choose Us
          </p>

          <h2 className="
            text-5xl md:text-6xl
            font-bold
            leading-tight
            text-black
          ">
            Logistics Solutions Built On Reliability & Trust
          </h2>

          <p className="
            mt-8
            text-lg
            text-gray-600
            leading-relaxed
          ">
            Density Freight Inc. combines operational efficiency,
            trusted carrier partnerships, and modern freight coordination
            to deliver dependable transportation solutions across
            North America.
          </p>

        </motion.div>

        {/* FEATURES GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}

          variants={staggerContainer}

          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <motion.div
                key={index}

                variants={fadeUp}

                className="
                  group
                  relative

                  rounded-[32px]

                  border border-black/5

                  bg-[#f7f9fc]

                  p-10

                  overflow-hidden

                  transition-all duration-700

                  hover:-translate-y-2
                  hover:bg-white
                  hover:shadow-[0_20px_80px_rgba(0,0,0,0.08)]
                "
              >

                {/* HOVER EFFECT */}
                <div className="
                  absolute inset-0

                  opacity-0
                  group-hover:opacity-100

                  transition-all duration-700

                  bg-gradient-to-br
                  from-blue-500/[0.03]
                  to-transparent
                " />

                {/* ICON */}
                <div className="
                  relative

                  w-16 h-16

                  rounded-2xl

                  bg-black

                  flex items-center justify-center

                  mb-8

                  transition-all duration-700

                  group-hover:scale-110
                ">

                  <Icon
                    size={28}
                    className="text-white"
                  />

                </div>

                {/* TITLE */}
                <h3 className="
                  relative
                  text-2xl
                  font-bold
                  text-black
                  mb-5
                ">
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="
                  relative
                  text-gray-600
                  leading-relaxed
                  text-lg
                ">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
}