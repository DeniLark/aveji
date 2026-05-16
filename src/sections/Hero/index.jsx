import "./Hero.scss"
import HeroImage1 from "../../assets/hero1.jpg"
import HeroImage2 from "../../assets/hero2.jpg"

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__header">
        <div className="hero__title">
          <h1 className="h1">Эксклюзивная и нестандартная мебель для дома</h1>
        </div>
        <div className="hero__link">
          <div>
            <a className="link" href="#">Заказать проект</a>
          </div>
        </div>
      </div>
      <div className="hero__content">
        <div className="hero__text">
          <p>Мы можем произвести любую мебель для вашего проекта и найти производственное решение любой задумки.</p>

          <div className="hero__text-link">
            <a className="link" href="#">Заказать проект</a>
          </div>

          <img src={HeroImage2} />
        </div>
        <div className="hero__image">
          <img src={HeroImage1} />
        </div>
      </div>
    </section>
  )
}

export default Hero