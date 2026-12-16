import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { books } from '../data/books'
import { eventBus } from '../lib/eventBus'

/** Formato simples: tem @ e um ponto depois do @. */
function emailValido(valor) {
  const arroba = valor.indexOf('@')
  return arroba > 0 && valor.indexOf('.', arroba) > arroba + 1
}

function ReservationForm() {
  const [email, setEmail] = useState('')
  const [livroId, setLivroId] = useState('')
  const [erro, setErro] = useState('')
  const [confirmacao, setConfirmacao] = useState('')

  function enviar(event) {
    event.preventDefault()
    const limpo = email.trim()

    if (!limpo || !emailValido(limpo)) {
      setConfirmacao('')
      setErro('Digite seu e-mail para continuar.')
      return
    }
    if (!livroId) {
      setConfirmacao('')
      setErro('Escolha um livro para reservar.')
      return
    }

    const livro = books.find((b) => String(b.id) === livroId)
    setErro('')
    setConfirmacao(`Reserva solicitada para "${livro.title}"!`)
    eventBus.emit('reserva', { titulo: livro.title, email: limpo })
    setEmail('')
    setLivroId('')
  }

  return (
    <Card className="-rotate-1 rounded-sm bg-post-it text-marrom shadow-xl">
      <CardHeader>
        <CardTitle className="font-script text-4xl font-bold">Reserve seu livro</CardTitle>
      </CardHeader>
      <CardContent>
        {/* noValidate: a validação é a nossa, não a do navegador */}
        <form onSubmit={enviar} noValidate className="flex flex-col gap-3">
          <Input
            type="email"
            placeholder="seu@email.com"
            aria-label="Seu e-mail"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErro('') }}
            className="border-marrom bg-creme text-marrom focus-visible:ring-2"
          />
          <select
            aria-label="Livro"
            value={livroId}
            onChange={(e) => { setLivroId(e.target.value); setErro('') }}
            className="h-9 rounded-sm border border-marrom bg-creme px-3 text-sm text-marrom focus:outline-2 focus:outline-marrom"
          >
            <option value="">Selecione um livro</option>
            {books.map(({ id, title }) => (
              <option key={id} value={id}>{title}</option>
            ))}
          </select>
          <Button type="submit">Solicitar reserva</Button>
        </form>
        {erro && <p className="mt-3 text-sm font-bold text-destructive" role="alert">{erro}</p>}
        {confirmacao && <p className="mt-3 text-sm font-bold" role="status">{confirmacao}</p>}
      </CardContent>
    </Card>
  )
}

export default ReservationForm
