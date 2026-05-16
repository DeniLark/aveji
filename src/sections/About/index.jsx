import "./About.scss"

const aboutInfoItems = [
  {
    title: "1 год",
    text: "гарантии на всю продукцию"
  },

  {
    title: "300+",
    text: "выполненных проектов"
  },

  {
    title: "15 дней",
    text: "срок производства"
  }
]

const About = () => {
  return (
    <section className="about">
      <div className="about__title-block">
        <h2 className="h2 about__title">
          Более 5 лет создаем мебель для вашего комфорта
        </h2>

        <h2 className="h2 about__title--mobile">
          О компании
        </h2>
      </div>
      <div className="about__text-block">
        <div className="about__text">
          <p>
            Мы — команда профессионалов, которые могут произвести любую мебель для вашего проекта, а также найти производственное решение любой задумки.
          </p>
          <p>
            Наша основная цель — реализовывать самые смелые задумки, и делать это качественно и аккуратно.
          </p>
          <p>
            В качестве материалов мы используем натуральные — стекло, дерево, бетон, камень, металл и эпоксидную смолу.
          </p>
        </div>
        <div className="about__info">
          {aboutInfoItems.map(item => {
            return (
              <div key={item.title} className="about__info-item">
                <h3 className="h3">{item.title}</h3>
                <p className="text-normal">
                  {item.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About