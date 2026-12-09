
import { useState } from 'react'
import { books } from '../data/books'

function AvailabilityCheck({ emprestimos }) {
  const [search, setSearch] = useState('')
  const [bookFound, setBookFound] = useState(null)

  function consultar() {
    const result = books.find((book) =>
      book.title.toLowerCase().includes(search.toLowerCase())
    )

    setBookFound(result || false)
  }

  function verificarStatus(book) {
    const emprestado = emprestimos.some(
      (item) => item.id === book.id
    )

    if (emprestado) return 'Emprestado'
    if (!book.available) return 'Indisponível'
    return 'Disponível'
  }

  return (
    <section className="availability-check">
      <h2>Consultar disponibilidade</h2>
      <p>Pesquise um livro para verificar se ele está disponível.</p>

      <div className="availability-search">
        <input
          type="text"
          placeholder="Digite o nome do livro..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={consultar} disabled={!search.trim()}>
          Consultar
        </button>
      </div>

      {bookFound === false && (
        <p className="availability-result">
          Nenhum livro encontrado.
        </p>
      )}

      {bookFound && (
        <div className="availability-result">
          <h3>{bookFound.title}</h3>
          <p>Autor: {bookFound.author}</p>
          <strong>{verificarStatus(bookFound)}</strong>
        </div>
      )}
    </section>
  )
}

export default AvailabilityCheck
