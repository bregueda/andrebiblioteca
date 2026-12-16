import BookCard from './BookCard'

// Grade de livros. O filtro por gênero já vem feito do App.
function BookGrid({ books, emprestimos, onEmprestar }) {
  if (books.length === 0) {
    return (
      <p className="rounded-sm bg-creme p-6 text-center text-marrom">
        Nenhum livro encontrado neste gênero.
      </p>
    )
  }

  // Mobile-first: 1 coluna no celular, 2 no tablet, 3 no desktop
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some((item) => item.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  )
}

export default BookGrid
