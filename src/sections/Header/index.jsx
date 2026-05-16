import LogoImage from "../../assets/logo.svg"
import MainMenu from "../../components/MainMenu"
import "./Header.scss"

const Header = () => {
  return (
    <header className="header">
      <div>
        <img src={LogoImage} alt="logo" />
      </div>
      <MainMenu />
    </header>
  )
}

export default Header