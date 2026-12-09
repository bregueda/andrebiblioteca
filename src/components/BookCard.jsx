
function BookCard({ book, emprestado, onEscolher }) {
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

          {emprestado ? (
            <span className="unavailable">Emprestado</span>
          ) : !book.available ? (
            <span className="unavailable">Indisponível</span>
          ) : (
            <span className="available">Disponível</span>
          )}
        </div>

        {book.available && !emprestado && (
          <button
            className="choose-button"
            onClick={() => onEscolher(book)}
          >
            Escolher livro
          </button>
        )}
      </div>
    </article>
  )
}

export default BookCard

