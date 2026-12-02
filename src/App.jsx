
import { useState } from 'react'
import { books, genres } from './data/books'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'

function App() {
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('Todos')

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
          <h1>♡ Biblioteca Digital</h1>
          <p>Um cantinho especial para quem ama histórias.</p>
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
          {filteredBooks.length} livros encontrados ♡
        </p>

        {filteredBooks.length > 0 ? (
          <BookGrid books={filteredBooks} />
        ) : (
          <p className="empty-message">
            Nenhum livro encontrado. Tente outra pesquisa ♡
          </p>
        )}
      </main>
    </div>
  )
}

export default App
