// Tempo que a "requisição" simulada demora para responder
export const ATRASO_MS = 1500

/**
 * Simula uma consulta ao servidor sobre a disponibilidade de um livro.
 * @param {{ title: string, available: boolean }} livro
 * @returns {Promise<boolean>} resolve com `true` se o livro está disponível
 */
export function consultarDisponibilidade(livro) {
  return new Promise((resolve) => {
    // O setTimeout manda este callback para a fila de macrotasks:
    // a Promise é devolvida na hora e a página continua livre enquanto espera.
    setTimeout(() => {
      console.log('3. macrotask: o setTimeout disparou')
      resolve(livro.available)
    }, ATRASO_MS)
  })
}