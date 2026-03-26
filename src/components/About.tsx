import React from "react";
import { motion } from "framer-motion";
export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-12"
        >
          <span className="text-[#FF2D78] font-bold tracking-widest text-sm uppercase">
            01 / About
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="pl-6 border-l-2 border-[#FF2D78]/30"
          >
            <h2 className="text-3xl md:text-4xl font-['Syne'] font-bold text-white mb-6">
              Engineering with a{" "}
              <span className="text-[#FF2D78]">Design Soul</span>
            </h2>

            <div className="space-y-6 text-[#8892A4] text-lg leading-relaxed">
              {/*make this copy not suck also*/}
              <p>
                Hello! I'm Jeni, a software developer who speaks the language of
                designers. I fell in love with both design and development in my
                highshool game design class, and I never looked back. Today, I build 
                robust applications with a keen eye fo aesthetics and user experience.
              </p>
              <p>
                I've worked with startups and established companies to ship
                products that solve real problems. My philosophy is simple: code
                is a tool to empower people. Whether it's a complex dashboard or
                a simple landing page, I obsess over performance, accessibility,
                and the tiny details that make a difference.
              </p>
              <p>
                When I'm not coding, you can find me exploring new places, 
                doing arts and crafts, or perfecting my aim on the archery range.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.4,
            }}
            className="bg-[#161B27] p-8 md:p-10 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-[#FF2D78]/30 transition-colors"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF2D78] rounded-full filter blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity" />

            <div className="grid grid-cols-2 gap-8 relative z-10">
              <div>
                <span className="block text-5xl md:text-6xl font-['Syne'] font-bold text-white mb-2">
                  5<span className="text-[#FF2D78]">+</span>
                </span>
                <span className="text-[#8892A4] text-sm uppercase tracking-wider">
                  Years Experience
                </span>
              </div>
              <div>
                <span className="block text-5xl md:text-6xl font-['Syne'] font-bold text-white mb-2">
                  100<span className="text-[#FF2D78]">%</span>
                </span>
                <span className="text-[#8892A4] text-sm uppercase tracking-wider">
                  Fueled by chai
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
