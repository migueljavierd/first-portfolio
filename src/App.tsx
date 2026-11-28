import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Tools } from './components/Tools'

function App() {
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        href="#main-content"
      >
        Skip to content
      </a>

      <Navbar />

      <main className="focus:outline-none" id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Tools />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
