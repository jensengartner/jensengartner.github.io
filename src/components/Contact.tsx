import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, Dribbble } from 'lucide-react'
export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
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
          className="mb-8"
        >
          <span className="text-[#FF2D78] font-bold tracking-widest text-sm uppercase">
            04 / Contact
          </span>
          <h2 className="text-5xl md:text-7xl font-['Syne'] font-extrabold text-white mt-6 mb-8 tracking-tight">
            LET'S WORK <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2D78] to-purple-600">
              TOGETHER
            </span>
          </h2>
          <p className="text-xl text-[#8892A4] max-w-2xl mx-auto mb-12">
            I'm currently available for freelance projects and open to full-time
            opportunities. If you have a project that needs some creative love,
            I'd love to hear about it.
          </p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mb-16"
        >
          <a
            href="mailto:hello@email.dev"
            className="inline-flex items-center text-3xl md:text-5xl font-bold text-white hover:text-[#FF2D78] transition-colors border-b-2 border-[#FF2D78] pb-2"
          >
            <Mail className="mr-4 h-8 w-8 md:h-12 md:w-12" />
            hello@myemail.dev
          </a>
        </motion.div>

        <div className="flex justify-center space-x-8 mb-16">
          {[
            {
              icon: Github,
              href: 'https://github.com',
            },
            {
              icon: Linkedin,
              href: 'https://linkedin.com',
            },
            {
              icon: Dribbble,
              href: 'https://dribbble.com',
            },
            {
              icon: Twitter,
              href: 'https://twitter.com',
            },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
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
                duration: 0.4,
                delay: index * 0.1,
              }}
              className="text-[#8892A4] hover:text-white hover:scale-110 transition-all p-3 bg-white/5 rounded-full hover:bg-[#FF2D78] hover:shadow-[0_0_20px_rgba(255,45,120,0.4)]"
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </div>

{/*should move the footer to a seperate component */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[#8892A4] text-sm">
          <p>
            &copy; {new Date().getFullYear()} Jeni G. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            Built with React, Tailwind & Framer Motion
          </p>
        </div>
      </div>
    </section>
  )
}
