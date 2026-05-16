const handlerScroll = (event, ref) => {
  event.preventDefault()

  if (ref.current) {
    ref.current.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

export {handlerScroll}