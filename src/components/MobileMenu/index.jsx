import { menuItems, phone } from "../../data/linksNavbar"
import MenuItem from "../MenuItem"
import MenuItemPhone from "../MenuItemPhone"
import "./styles.scss"

const MobileMenu = (props) => {
  const { setIsShowMenu, menuItems } = props

  return (
    <div className="mobile-menu">
      <div className="mobile-menu__header">
        <button
          className="btn-close"
          onClick={() => setIsShowMenu(false)}
        >
          <span className="btn-close__left"></span>
          <span className="btn-close__right"></span>
        </button>
      </div>
      <div className="mobile-menu__body">
        <ul>
          {menuItems.map(item => {
            return (
              <MenuItem
                className="main-menu__item text-large"
                key={item.text}
                menuItem={item}
                setIsShowMenu={setIsShowMenu}
              />
            )
          })}

          <div className="mobile-menu__phone">
            <MenuItemPhone text={phone} />
          </div>
        </ul>
      </div>

    </div>
  )
}

export default MobileMenu