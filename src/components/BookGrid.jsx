import BookCard from './BookCard'

// Grade de livros. Recebe o catálogo e o gênero ativo e faz o filtro aqui.
function BookGrid({ books, generoAtivo, busca, emprestimos, onEmprestar }) {
  const termo = busca.trim().toLowerCase()

  const livrosFiltrados = books.filter((book) => {
    const { title, author, genre } = book

    const bateGenero = generoAtivo === 'Todos' || genre === generoAtivo
    const bateBusca =
      title.toLowerCase().includes(termo) || author.toLowerCase().includes(termo)

    return bateGenero && bateBusca
  })

  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
        {`${livrosFiltrados.length} livros encontrados`}
      </p>

      {livrosFiltrados.length === 0 ? (
        <p className="rounded-lg border bg-card p-6 text-center text-muted-foreground">
          Nenhum livro encontrado. Tente outra busca ou outro gênero.
        </p>
      ) : (
        // Mobile-first: 1 coluna no celular, 2 no tablet, 3 no desktop
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {livrosFiltrados.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              emprestado={emprestimos.some((item) => item.id === book.id)}
              onEmprestar={onEmprestar}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default BookGrid