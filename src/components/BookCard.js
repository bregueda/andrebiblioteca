function BookCard({ book }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
        <span className="text-5xl">📚</span>
      </div>

      <h2 className="font-bold text-lg text-gray-800">
        {book.title}
      </h2>

      <p className="text-gray-500 text-sm mt-1">
        {book.author}
      </p>

      <div className="flex justify-between items-center mt-4">
        <span className="text-sm text-purple-600">
          {book.genre}
        </span>

        <span className={`text-xs px-2 py-1 rounded-full ${
          book.available
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
        }`}>
          {book.available ? 'Disponível' : 'Indisponível'}
        </span>
      </div>
    </div>
  )
}

export default BookCard