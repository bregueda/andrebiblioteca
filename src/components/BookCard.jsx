
function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover">
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      </div>

      <div className="book-info">
        <span className="book-genre">{book.genre}</span>

        <h3>{book.title}</h3>

        <p className="book-author">{book.author}</p>

        <div className="book-footer">
          <span>{book.year}</span>

          <span className={book.available ? 'available' : 'unavailable'}>
            {book.available ? 'Disponível' : 'Indisponível'}
          </span>
        </div>
      </div>
    </article>
  )
}

export default BookCard
