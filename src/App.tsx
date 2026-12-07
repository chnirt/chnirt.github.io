import { Contact } from './components/Contact'
import { Dock } from './components/Dock'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Personal } from './components/Personal'
import { Stack } from './components/Stack'
import { Testimonials } from './components/Testimonials'
import { Topbar } from './components/Topbar'
import { Ventures } from './components/Ventures'
import { Work } from './components/Work'
import { Writing } from './components/Writing'

export default function App() {
  return (
    <div className="page">
      <Topbar />
      <Hero />
      <Work />
      <Experience />
      <Testimonials />
      <Stack />
      <Ventures />
      <Writing />
      <Personal />
      <Contact />
      <Footer />
      <Dock />
    </div>
  )
}
