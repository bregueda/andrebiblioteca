
import BookCard from './BookCard'

function BookGrid({ books, emprestimos, escolherLivro }) {
  return (
    <div className="book-grid">
      {books.map((book) => {
        const emprestado = emprestimos.some(
          (item) => item.id === book.id
        )

        return (
          <BookCard
            key={book.id}
            book={book}
            emprestado={emprestado}
            onEscolher={escolherLivro}
          />
        )
      })}
    </div>
  )
}

export default BookGrid
