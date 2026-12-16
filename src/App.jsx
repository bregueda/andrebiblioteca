import { useState } from 'react'
import { books, genres } from './data/books'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'
import AvailabilityCheck from './components/AvailabilityCheck'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import { eventBus } from './lib/eventBus'

function App() {
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('Todos')
  const [emprestimos, setEmprestimos] = useState([])
  const [mensagem, setMensagem] = useState('')

  // Escolher um livro
  function escolherLivro(livro) {
    if (!livro.available) return

    if (emprestimos.some((item) => item.id === livro.id)) return

    setEmprestimos((anteriores) => [...anteriores, livro])
    setMensagem(`Você escolheu "${livro.title}" com sucesso!`)
    eventBus.emit('emprestimo', { titulo: livro.title })
  }

  // Devolver um livro
  function devolverLivro(id) {
    const devolvido = emprestimos.find((item) => item.id === id)

    setEmprestimos((anteriores) =>
      anteriores.filter((livro) => livro.id !== id)
    )

    setMensagem('Livro devolvido com sucesso!')

    if (devolvido) eventBus.emit('devolucao', { titulo: devolvido.title })
  }

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())

    const matchesGenre =
      genre === 'Todos' || book.genre === genre

    return matchesSearch && matchesGenre
  })

  return (
    <div className="app">

      <header className="header">
        <div className="header-content">
          <h1>Biblioteca Digital</h1>
          <p>Um cantinho especial para quem ama histórias.</p>
          <p>Empréstimos: {emprestimos.length}</p>
        </div>
      </header>

      <main className="main-content">

        <div className="section-heading">
          <h2>Nosso acervo</h2>
          <p>Encontre sua próxima história favorita.</p>
        </div>

        <FilterBar
          search={search}
          setSearch={setSearch}
          genre={genre}
          setGenre={setGenre}
          genres={genres}
        />

        <p className="book-count">
          {filteredBooks.length} livros encontrados
        </p>

        {mensagem && (
          <p className="success-message">{mensagem}</p>
        )}

        {filteredBooks.length > 0 ? (
          <BookGrid
            books={filteredBooks}
            emprestimos={emprestimos}
            escolherLivro={escolherLivro}
          />
        ) : (
          <p className="empty-message">
            Nenhum livro encontrado. Tente outra pesquisa.
          </p>
        )}

        <AvailabilityCheck emprestimos={emprestimos} />

        <ReservationForm />

        <section className="loan-panel">
          <h2>Meus empréstimos</h2>

          {emprestimos.length === 0 ? (
            <p>Você ainda não escolheu nenhum livro.</p>
          ) : (
            emprestimos.map((livro) => (
              <div className="loan-item" key={livro.id}>
                <span>{livro.title}</span>

                <button onClick={() => devolverLivro(livro.id)}>
                  Devolver
                </button>
              </div>
            ))
          )}
        </section>

        <ActivityPanel />

      </main>
    </div>
  )
}

export default App