import "./MainMenu.scss"

const menuItems = ["О нас", "Проекты", "Материалы", "Отзывы"]

const MainMenu = () => {
  return (
    <div className="main-menu__wrapper">
      <nav className="main-menu">
        <ul>
          <div className="main-menu__items">
            {menuItems.map(item => {
              return (
                <MenuItem key={item} text={item} />
              )
            })}
          </div>
          <div className="main-menu__phone">
            <MenuItem text="+7 999 999 99 99" isPhone />
          </div>
        </ul>
      </nav>
    </div>
  )
}

const MenuItem = (props) => {
  const { text } = props

  return (
    <li className="main-menu__item text-large">
      <a className="nav-link" href="#">{text}</a>
    </li>
  )
}

export default MainMenu