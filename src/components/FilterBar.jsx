function FilterBar({ search, setSearch, genre, setGenre, genres }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <input
        type="text"
        placeholder="Buscar por título ou autor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
      />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
      >
        <option value="Todos">Todos os gêneros</option>

        {genres.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FilterBar