import React from 'react'
import { motion } from 'framer-motion'
const experiences = [
  {
    company: 'Booz Allen Hamilton',
    role: 'Frontend Developer, UX Designer',
    date: '2022 — Present',
    description: [
      'Led the migration of a legacy monolith to a Next.js micro-frontend architecture.',
      'Improved site performance by 40% through code splitting and image optimization.',
      'Mentored 3 junior developers and established code quality standards.',
    ],
  },
  {
    company: 'Renzoe Box',
    role: 'UX Designer',
    date: '2021 — 2022',
    description: [
      'Bridged the gap between design and engineering teams, creating a unified design system.',
      'Prototyped complex interactions in React that were used in final production.',
      'Conducted user research sessions to validate new feature concepts.',
    ],
  },
  {
    company: 'The Ohio State University',
    role: 'Student Web Developer',
    date: '2020 — 2022',
    description: [
      'Created and maintained university web pages using Drupal.',
      'Designed web pages to present information in a clear and visually appealing way.',
      'Organized webpages to make them easier to navigate.',
    ],
  },
]
export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-[#0F1117]">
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
          className="mb-16"
        >
          <span className="text-[#FF2D78] font-bold tracking-widest text-sm uppercase">
            02 / Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mt-4">
            Where I've <span className="text-[#8892A4]">Worked</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-[#FF2D78] ring-4 ring-[#0F1117]" />

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                <span className="text-[#8892A4] font-mono text-sm mt-1 sm:mt-0">
                  {exp.date}
                </span>
              </div>

              <div className="text-[#FF2D78] font-medium mb-4">{exp.role}</div>

              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li
                    key={i}
                    className="text-[#8892A4] leading-relaxed flex items-start"
                  >
                    <span className="mr-2 mt-2 w-1.5 h-1.5 bg-white/20 rounded-full flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
