import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, ArrowDown, Mail } from 'lucide-react'
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#FF2D78] rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600 rounded-full mix-blend-screen filter blur-[120px] opacity-5" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col items-start max-w-4xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="flex items-center space-x-2 mb-6"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-[#8892A4] text-sm font-medium tracking-wide">
              AVAILABLE FOR WORK
            </span>
          </motion.div>

{/*need to improve title text border for mobile */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-['Syne'] font-extrabold text-white leading-[1.1] mb-8 tracking-tight"
          >
            SOFTWARE <br />
            {/* fix gradients. maybe to be on all text instead of just developer? */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#8892A4]">
              DEVELOPER
            </span>{' '}
            <br />& UX DESIGNER
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="text-lg md:text-xl text-[#8892A4] max-w-2xl mb-10 leading-relaxed"
          >
            {/* add copy that doesn't suck */}
            I build accessible, pixel-perfect, and performant web experiences.
            Blending technical expertise with design sensibility to create
            products that users love.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-[#FF2D78] text-white font-bold rounded-full hover:bg-[#d12462] transition-colors shadow-[0_0_20px_rgba(255,45,120,0.3)] hover:shadow-[0_0_30px_rgba(255,45,120,0.5)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border border-[#8892A4] text-white font-bold rounded-full hover:border-white hover:bg-white/5 transition-all"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.5,
            }}
            className="flex items-center space-x-6 text-[#8892A4]"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF2D78] transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF2D78] transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:hello@myemail.dev"
              className="hover:text-[#FF2D78] transition-colors"
            >
              <Mail size={24} />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: -10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 1,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-[#8892A4]"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  )
}
