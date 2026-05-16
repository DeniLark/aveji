import "./styles.scss"
import feedbackImage from "../../assets/feedback-image.jpg"

const Feedback = () => {
  return (
    <section className="feedback">
      <div className="feedback__image-block">
        <img src={feedbackImage} />
      </div>
      <div className="feedback__form-block">
        <h2 className="h2 feedback__title">Хотите заказать проект?</h2>
        <p>Оставьте заявку, и мы вам перезвоним</p>
        <form
          className="feedback__form form"
          onSubmit={e => e.preventDefault}>
          <input className="form__input" type="text" placeholder="Имя" />
          <input className="form__input" type="text" placeholder="E-mail" />
          <input className="form__input" type="tel" placeholder="Телефон" />
          <input type="submit" value="Отправить заявку" className="btn" />
        </form>
      </div>
    </section>
  )
}

export default Feedback