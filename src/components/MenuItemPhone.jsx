const MenuItemPhone = (props) => {
  const { text, className } = props

  return (
    <li className={className}>
      <a className="nav-link" href="#">{text}</a>
    </li>
  )
}

export default MenuItemPhone