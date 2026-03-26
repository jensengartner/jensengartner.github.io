import React from 'react'
import { motion } from 'framer-motion'
const skillCategories = [
  {
    title: 'Languages and Frameworks',
    skills: [
      'Javascript',
      'TypeScript',
      'Python',
      'SQL',
      'Vue',
      'React',
      'Express',
    ],
  },
  {
    title: 'Tech & Tools',
    skills: [
      'Node',
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Pinia',
      'FastAPI',
    ],
  },
  {
    title: 'Design',
    skills: [
      'Figma',
      'HTML/CSS/SCSS',
      'Tailwind',
      'Bootstrap',
      'Storybook',
    ],
  },
]
export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Decorative Number */}
      <div className="absolute right-0 top-20 text-[20rem] font-['Syne'] font-bold text-white/5 leading-none select-none pointer-events-none -z-10">
        03
      </div>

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
            03 / Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mt-4">
            Technical <span className="text-[#8892A4]">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2 inline-block">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[#161B27] border border-white/5 rounded-full text-[#8892A4] text-sm hover:text-white hover:border-[#FF2D78]/50 hover:bg-[#FF2D78]/5 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
