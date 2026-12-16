import { useState } from 'react'
import { consultarDisponibilidade } from '../services/availability'
import { eventBus } from '../lib/eventBus'

function AvailabilityCheck({ emprestimos }) {
  const [search, setSearch] = useState('')
  const [bookFound, setBookFound] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function consultar() {
    const busca = search.trim()

    setLoading(true)
    setError('')
    setBookFound(null)

    eventBus.emit('consulta-iniciada', { busca })

    console.log('1. Consulta iniciada (código síncrono)')
    try {
      const promessa = consultarDisponibilidade(busca)
      console.log('2. Promise criada, a página continua livre')

      const livro = await promessa

      console.log('3. Promise resolvida, depois do setTimeout')

      setBookFound(livro)
      eventBus.emit('consulta-concluida', { titulo: livro.title })
    } catch (erro) {
      setError(erro.message)
      eventBus.emit('consulta-falhou', { busca })
    } finally {
      setLoading(false)
    }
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

        <button
          onClick={consultar}
          disabled={!search.trim() || loading}
        >
          {loading ? 'Consultando...' : 'Consultar'}
        </button>
      </div>

      {loading && (
        <p className="availability-result" role="status">
          Consultando o acervo, aguarde um instante...
        </p>
      )}

      {error && (
        <p className="availability-result" role="alert">
          {error}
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