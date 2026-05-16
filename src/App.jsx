import About from "./sections/About"
import Feedback from "./sections/Feedback"
import Footer from "./sections/Footer"
import Header from "./sections/Header"
import Hero from "./sections/Hero"
import HowWeWork from "./sections/HowWeWork"
import Projects from "./sections/Projects"
import Reviews from "./sections/Reviews"

function App() {

  return (
    <div className="container">
      <Header />
      <Hero />
      <About />
      <HowWeWork />
      <Projects />
      <Reviews />
      <Feedback />
      <Footer />
    </div>
  )
}

export default App
