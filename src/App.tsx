
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'

import { About } from './components/About'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
// import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
export function App() {
  return (
    <div className="min-h-screen bg-[#0F1117] text-white selection:bg-[#FF2D78] selection:text-white overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        {/* <Projects /> */}
        <Contact />
      </main>
    </div>
  )
}
