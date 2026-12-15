import { books } from '../data/books'

export const ATRASO_MS = 1500

export function consultarDisponibilidade(titulo) {
  return new Promise((resolve, reject) => {
   
    setTimeout(() => {
      const termo = titulo.trim().toLowerCase()

      const livro = books.find((item) =>
        item.title.toLowerCase().includes(termo)
      )

      if (livro) {
        resolve(livro)
      } else {
        reject(new Error('Nenhum livro encontrado.'))
      }
    }, ATRASO_MS)
  })
}