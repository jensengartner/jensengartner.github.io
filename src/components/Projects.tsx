// Want to give each project its own page eventually

import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'
const projects = [
  {
    id: 1,
    title: 'Stargazer',
    category: 'Mobile App',
    description:
      'A mobile app thats tracks weather patterns, celestial events, and light polution levels to help users find the best stargazing spots.',
    tech: ['React', 'TypeScript', 'Figma API', 'Node.js'],
    github: '#',
    demo: '#',
    image: 'bg-gradient-to-br from-purple-900 to-indigo-900',
  },
  {
    id: 2,
    title: 'Beet Share (IN DEVELOPMENT)',
    category: 'Streaming/Social Media',
    description:
      'Music sharing platform for artists to upload short tracks to their profiles.',
    tech: ['React', 'D3.js', 'Tailwind', 'Firebase'],
    github: '#',
    demo: '#',
    image: 'bg-gradient-to-br from-blue-900 to-cyan-900',
  },
  {
    id: 3,
    title: 'NexTrip',
    category: 'Productivity',
    description:
      'Travel planning application focusing on collaborative itinerary building. Includes expense tracking and group voting features.',
    tech: ['React Native', 'Expo', 'Supabase', 'Reanimated'],
    github: '#',
    demo: '#',
    image: 'bg-gradient-to-br from-emerald-900 to-teal-900',
  },
  {
    id: 4,
    title: 'Mobile Mechanic (IN DESIGN)',
    category: 'Services',
    description:
      'Application that connects users with local mechanics for on-demand car repairs. ',
    tech: ['TypeScript', 'Storybook', 'Rollup', 'Jest'],
    github: '#',
    demo: '#',
    image: 'bg-gradient-to-br from-orange-900 to-red-900',
  },
]
export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-[#0F1117]">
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
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-[#FF2D78] font-bold tracking-widest text-sm uppercase">
              04 / Projects
            </span>
            <h2 className="text-4xl md:text-5xl font-['Syne'] font-bold text-white mt-4">
              Selected <span className="text-[#8892A4]">Works</span>
            </h2>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-white hover:text-[#FF2D78] transition-colors group"
          >
            <span className="mr-2 font-medium">View all on GitHub</span>
            <ArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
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
              className="group relative bg-[#161B27] rounded-2xl overflow-hidden border border-white/5 hover:border-[#FF2D78]/30 transition-all hover:-translate-y-2 duration-300"
            >
              {/* Project Image Placeholder */}
              <div
                className={`h-48 w-full ${project.image} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10">
                  {project.category}
                </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-['Syne'] font-bold text-white group-hover:text-[#FF2D78] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      className="text-[#8892A4] hover:text-white transition-colors"
                      aria-label="GitHub Repo"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.demo}
                      className="text-[#8892A4] hover:text-white transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <p className="text-[#8892A4] mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-[#8892A4] bg-white/5 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
