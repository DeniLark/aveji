import "./styles.scss"
import quoteIcon from "../../assets/quote.svg"

const reviews = [
  {
    author: "Игорь Антонов",
    text: "Обратилась к Aveji по рекомендации. Команда сразу поняла, какой дизайн я хочу. Предоставили несколько вариантов и в течение недели сделали наброски. Итог понравился, все на высшем уровне."
  },
  {
    author: "Ольга Иванова",
    text: "После пары заказов у компании Aveji убедилась, что за мебелью теперь только к ним. Абсолютно любые решения, в любых размерах и форм-факторе, то что нужно!"
  },
  {
    author: "Аркадий Макаров",
    text: "Aveji — настоящие профессионалы своего дела. Быстро поняли мою задумку, сделали дизайн, согласовали и изготовили мебель. А потом еще и бесплатно все собрали на месте. Большое спасибо!"
  }
]

const Reviews = () => {
  return (
    <section className="reviews">
      <h2 className="h2">Отзывы</h2>
      <div className="reviews__list">
        {reviews.map(item => {
          return (
            <div key={item.author} className="review">
              <img src={quoteIcon} />
              <div className="review__author text-large-bold">{item.author}</div>
              <p>{item.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Reviews