import { menuItems, phone } from "../../data/linksNavbar"
import { handlerScroll } from "../../utilities/scroll"
import "./MainMenu.scss"

const MainMenu = (props) => {
  const { menuItems } = props

  return (
    <div className="main-menu__wrapper">
      <nav className="main-menu">
        <ul>
          <div className="main-menu__items">
            {menuItems.map(item => {
              return (
                <MenuItem key={item.text} menuItem={item} />
              )
            })}
          </div>
          <div className="main-menu__phone">
            <MenuItemPhone text={phone} />
          </div>
        </ul>
      </nav>
    </div>
  )
}

const MenuItem = (props) => {
  const { menuItem } = props

  return (
    <li className="main-menu__item text-large">
      <a
        className="nav-link" href="#"
        onClick={e => handlerScroll(e, menuItem.ref)}
      >
        {menuItem.text}
      </a>
    </li>
  )
}

const MenuItemPhone = (props) => {
  const { text } = props

  return (
    <li className="main-menu__item text-large">
      <a className="nav-link" href="#">{text}</a>
    </li>
  )
}

export default MainMenu