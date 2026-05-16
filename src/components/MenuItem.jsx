import { handlerScroll } from "../utilities/scroll"

const MenuItem = (props) => {
  const { menuItem, className, setIsShowMenu } = props

  return (
    <li className={className}>
      <a
        className="nav-link" href="#"
        onClick={e => {
          handlerScroll(e, menuItem.ref)
          if (setIsShowMenu) setIsShowMenu(false)
        }}
      >
        {menuItem.text}
      </a>
    </li>
  )
}

export default MenuItem