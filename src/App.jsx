import { useState } from 'react'
import { books, genres } from './data/books'
import Header from './components/Header'
import Destaques from './components/Destaques'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'
import Footer from './components/Footer'
import { eventBus } from './lib/eventBus'

function App() {
  // Estado elevado: o que mais de um componente usa vive aqui
  const [generoAtivo, setGeneroAtivo] = useState('Todos')
  const [emprestimos, setEmprestimos] = useState([])
  const [escuro, setEscuro] = useState(false)

  function filtrarGenero(genero) {
    setGeneroAtivo(genero)
    eventBus.emit('filtro', { genero })
  }

  function emprestar(livro) {
    if (!livro.available) return
    if (emprestimos.some((item) => item.id === livro.id)) return
    // Atualização imutável e funcional: nunca push
    setEmprestimos((anteriores) => [...anteriores, livro])
    eventBus.emit('emprestimo', { titulo: livro.title })
  }

  function devolver(id) {
    const devolvido = emprestimos.find((item) => item.id === id)
    setEmprestimos((anteriores) => anteriores.filter((l) => l.id !== id))
    if (devolvido) eventBus.emit('devolucao', { titulo: devolvido.title })
  }

  // Derivado do estado, sem estado extra
  const livrosVisiveis =
    generoAtivo === 'Todos' ? books : books.filter((l) => l.genre === generoAtivo)

  return (
    // A classe dark fica no ancestral, então dark: vale para todos os filhos
    <div className={escuro ? 'dark' : ''}>
      <div className="min-h-screen space-y-4 bg-background p-3 text-foreground sm:space-y-6 sm:p-6">
        <Header
          total={emprestimos.length}
          escuro={escuro}
          alternarTema={() => setEscuro((atual) => !atual)}
        />

        <Destaques />

        <section className="grade-oliva mx-auto max-w-6xl space-y-6 p-5 text-marrom sm:p-10">
          <h2 className="text-4xl uppercase leading-none sm:text-6xl">Nosso acervo</h2>
          <FilterBar
            genres={['Todos', ...genres]}
            generoAtivo={generoAtivo}
            onFiltrar={filtrarGenero}
          />
          <p className="text-[11px] uppercase tracking-[0.2em]">
            {livrosVisiveis.length} livros encontrados
          </p>
          <BookGrid books={livrosVisiveis} emprestimos={emprestimos} onEmprestar={emprestar} />
        </section>

        <section className="grade-marrom mx-auto grid max-w-6xl gap-8 p-5 sm:p-10 lg:grid-cols-2">
          <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
          <ReservationForm />
        </section>

        <ActivityPanel />
        <Footer />
      </div>
    </div>
  )
}

export default App
