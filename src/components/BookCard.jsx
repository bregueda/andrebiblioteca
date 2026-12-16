import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { consultarDisponibilidade } from '../services/availability'
import { eventBus } from '../lib/eventBus'

// Cor do placeholder da capa, uma por gênero
const coresPorGenero = {
  Romance: 'bg-rosa text-marrom',
  Fantasia: 'bg-post-it text-marrom',
  Ficção: 'bg-marrom text-creme',
  Clássico: 'bg-creme text-marrom border border-marrom/30',
  Mistério: 'bg-stone-700 text-creme',
}

function BookCard({ book, emprestado, onEmprestar }) {
  const { id, title, author, genre, pages, available } = book
  const [consultando, setConsultando] = useState(false)
  const [resultado, setResultado] = useState('')

  // Consulta simulada: Promise + setTimeout, com estado de carregamento
  async function consultar() {
    setConsultando(true)
    setResultado('')
    eventBus.emit('consulta-iniciada', { busca: title })
    try {
      const livro = await consultarDisponibilidade(title)
      setResultado(livro.available ? 'Disponível para empréstimo' : 'Indisponível no momento')
      eventBus.emit('consulta-concluida', { titulo: livro.title })
    } catch {
      setResultado('Indisponível no momento')
      eventBus.emit('consulta-falhou', { busca: title })
    } finally {
      setConsultando(false)
    }
  }

  return (
    <Card
      className={`group relative mt-4 h-full overflow-visible rounded-sm bg-creme text-marrom shadow-md ring-0 transition hover:rotate-0 hover:shadow-xl ${
        id % 2 ? 'rotate-1' : '-rotate-1'
      }`}
    >
      {/* Fita adesiva no topo */}
      <span
        aria-hidden
        className="fita pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2"
      />

      <CardHeader className="pt-2">
        {/* Capa placeholder: a inicial cresce no hover do card */}
        <div
          className={`flex h-36 items-center justify-center overflow-hidden rounded-sm ${
            coresPorGenero[genre] ?? 'bg-muted'
          }`}
        >
          <span className="font-heading text-7xl transition-transform group-hover:scale-125">
            {title.charAt(0)}
          </span>
        </div>
        <span className="mt-2 font-script text-xl font-bold text-ocre">{genre}</span>
        <CardTitle className="font-heading text-2xl leading-tight">{title}</CardTitle>
        <p className="text-sm">
          {author} · {pages} páginas
        </p>
      </CardHeader>

      <CardContent className="mt-auto flex flex-col gap-2">
        <Button disabled={!available || emprestado} onClick={() => onEmprestar(book)}>
          {emprestado ? 'Emprestado' : available ? 'Emprestar' : 'Indisponível'}
        </Button>
        <Button
          variant="outline"
          className="border-marrom bg-creme text-marrom hover:bg-oliva"
          disabled={consultando}
          onClick={consultar}
        >
          {consultando ? 'Consultando...' : 'Consultar disponibilidade'}
        </Button>
        {resultado && (
          <p className="text-sm font-bold" role="status">
            {resultado}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default BookCard
