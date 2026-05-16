import { useEffect, useState } from "react"
import LogoImage from "../../assets/logo.svg"
import MainMenu from "../../components/MainMenu"
import MobileMenu from "../../components/MobileMenu"
import "./Header.scss"

const Header = (props) => {
  const { menuItems } = props
  const [isShowMenu, setIsShowMenu] = useState(false)

  useEffect(() => {
    if (isShowMenu) {
      // Отключаем прокрутку, когда модальное окно открыто
      document.body.style.overflow = 'hidden'
    } else {
      // Возвращаем прокрутку при закрытии
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset';
    }
  }, [isShowMenu])

  return (
    <header className="header">
      <div>
        <img src={LogoImage} alt="logo" />
      </div>
      <MainMenu menuItems={menuItems} />
      <button
        className="btn-show-mobile-menu"
        onClick={() => setIsShowMenu(true)}
      >
        <span></span>
        <span></span>
        <span className="small"></span>
      </button>
      {isShowMenu &&
        <div className="header__mobile-menu">
          <MobileMenu
            setIsShowMenu={setIsShowMenu}
            menuItems={menuItems}
          />
        </div>
      }

    </header>
  )
}

export default Header