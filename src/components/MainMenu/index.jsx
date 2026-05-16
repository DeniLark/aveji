import { menuItems, phone } from "../../data/linksNavbar"
import { handlerScroll } from "../../utilities/scroll"
import MenuItem from "../MenuItem"
import MenuItemPhone from "../MenuItemPhone"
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
                <MenuItem
                  key={item.text}
                  menuItem={item}
                  className="main-menu__item text-large"
                />
              )
            })}
          </div>
          <div className="main-menu__phone">
            <MenuItemPhone
              className="main-menu__item text-large"
              text={phone}
            />
          </div>
        </ul>
      </nav>
    </div>
  )
}

export default MainMenu