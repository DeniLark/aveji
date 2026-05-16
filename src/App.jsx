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

  const aboutRef = useRef(null)
  const howWeWorkRef = useRef(null)
  const projectsRef = useRef(null)
  const reviewsRef = useRef(null)

  const menuItems = [
    {
      text: "О нас",
      ref: aboutRef
    },
    {
      text: "Как мы работаем",
      ref: howWeWorkRef
    },
    {
      text: "Проекты",
      ref: projectsRef
    },
    {
      text: "Отзывы",
      ref: reviewsRef
    }
  ]

  return (
    <div className="container">
      <Header menuItems={menuItems} />
      <Hero feedbackRef={feedbackRef} />
      <div ref={aboutRef}>
        <About />
      </div>
      <div ref={howWeWorkRef}>
        <HowWeWork />
      </div>
      <div ref={projectsRef}>
        <Projects />
      </div>
      <div ref={reviewsRef}>
        <Reviews />
      </div>
      <div ref={feedbackRef}>
        <Feedback />
      </div>
      <Footer />
    </div>
  )
}

export default App
