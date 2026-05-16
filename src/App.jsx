import { useRef } from "react"
import About from "./sections/About"
import Feedback from "./sections/Feedback"
import Footer from "./sections/Footer"
import Header from "./sections/Header"
import Hero from "./sections/Hero"
import HowWeWork from "./sections/HowWeWork"
import Projects from "./sections/Projects"
import Reviews from "./sections/Reviews"

function App() {
  const feedbackRef = useRef(null)

  return (
    <div className="container">
      <Header />
      <Hero feedbackRef={feedbackRef} />
      <About />
      <HowWeWork />
      <Projects />
      <Reviews />
      <div ref={feedbackRef}>
        <Feedback />
      </div>
      <Footer />
    </div>
  )
}

export default App
