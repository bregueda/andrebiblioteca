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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-purple-700 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">
            📚 Biblioteca Digital
          </h1>
          <p className="mt-2 text-purple-100">
            Explore livros, descubra histórias e encontre sua próxima leitura.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Nosso acervo
        </h2>

        <p className="text-gray-500 mb-6">
          Encontre seu próximo livro favorito.
        </p>

        <FilterBar
          search={search}
          setSearch={setSearch}
          genre={genre}
          setGenre={setGenre}
          genres={genres}
        />

        <p className="text-gray-500 mb-5">
          {filteredBooks.length} livros encontrados
        </p>

        {filteredBooks.length > 0 ? (
          <BookGrid books={filteredBooks} />
        ) : (
          <p className="text-gray-500 text-center py-10">
            Nenhum livro encontrado.
          </p>
        )}
      </main>
    </div>
  )
}

export default App