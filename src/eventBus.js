const listeners = {}

export const eventBus = {

  on(evento, callback) {
    if (!listeners[evento]) listeners[evento] = []
    listeners[evento].push(callback)

    return () => eventBus.off(evento, callback)
  },


  off(evento, callback) {
    if (!listeners[evento]) return

    listeners[evento] = listeners[evento].filter((item) => item !== callback)
  },

  
  emit(evento, dados) {
    if (!listeners[evento]) return

    listeners[evento].forEach((callback) => callback(dados))
  },
}