import { menuItems, phone } from "../../data/linksNavbar"
import "./styles.scss"

const MobileMenu = (props) => {
  const { setIsShowMenu } = props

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
              <MenuItem key={item} text={item} />
            )
          })}

          <div className="mobile-menu__phone">
            <MenuItem text={phone} />
          </div>
        </ul>
      </div>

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

export default MobileMenu