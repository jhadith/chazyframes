import { CtaBand } from './components/CtaBand'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { WhyChoose } from './components/WhyChoose'

function App() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Header />
      <Hero />
      <Services />
      <WhyChoose />
      <Projects />
      <CtaBand />
      <Footer />
    </main>
  )
}

export default App
