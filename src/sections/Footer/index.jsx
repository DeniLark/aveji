import "./styles.scss"

const Footer = () => {
  return (
    <footer className="footer">
      <div>
        <p>© 2023 Aveji</p>
        <p>Все права защищены</p>
      </div>
      <div>
        <a className="nav-link" href="#">Политика конфеденциальности / Оплата и доставка</a>
      </div>
      <div className="footer__social">
        <a className="nav-link" href="#">Вконтакте</a>
        <a className="nav-link" href="#">Телеграм</a>
      </div>
    </footer>
  )
}

export default Footer