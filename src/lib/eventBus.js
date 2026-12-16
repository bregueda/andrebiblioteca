// Barramento de eventos (padrão Observer).
// Quem dispara a ação só chama emit(); quem quer ouvir chama subscribe().

const listeners = {}

export const eventBus = {
  // Inscreve um callback em um evento.
  // Devolve uma função que cancela a inscrição (unsubscribe).
  subscribe(evento, callback) {
    if (!listeners[evento]) listeners[evento] = []
    listeners[evento].push(callback)

    return () => {
      listeners[evento] = listeners[evento].filter((item) => item !== callback)
    }
  },

  // Avisa todos os callbacks inscritos no evento.
  emit(evento, dados) {
    if (!listeners[evento]) return

    listeners[evento].forEach((callback) => callback(dados))
  },
}