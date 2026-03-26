// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



import React from 'react'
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
