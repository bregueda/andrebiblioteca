import { useState } from 'react'
import { books } from '../data/books'
import { eventBus } from '../lib/eventBus'

function ReservationForm() {
  const [email, setEmail] = useState('')
  const [selectedBook, setSelectedBook] = useState('')
  const [reservations, setReservations] = useState([])
  const [message, setMessage] = useState('')

  function fazerReserva(e) {
    e.preventDefault()

    if (!email.includes('@') || !email.includes('.')) {
      setMessage('Digite um e-mail válido.')
      return
    }

    if (!selectedBook) {
      setMessage('Escolha um livro para reservar.')
      return
    }

    const book = books.find(
      (item) => String(item.id) === selectedBook
    )

    const newReservation = {
      id: Date.now(),
      email,
      bookTitle: book.title
    }

    setReservations([...reservations, newReservation])
    setMessage(`Reserva solicitada para "${book.title}"!`)
    eventBus.emit('reserva', { titulo: book.title, email })
    setEmail('')
    setSelectedBook('')
  }

  return (
    <section className="reservation-form">
      <h2>Reserve seu livro</h2>
      <p>Escolha uma história e informe seu e-mail para solicitar a reserva.</p>

      <form onSubmit={fazerReserva}>
        <label htmlFor="reservation-email">Seu e-mail</label>
        <input
          id="reservation-email"
          type="email"
          placeholder="exemplo@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="reservation-book">Escolha um livro</label>
        <select
          id="reservation-book"
          value={selectedBook}
          onChange={(e) => setSelectedBook(e.target.value)}
          required
        >
          <option value="">Selecione um livro</option>

          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title} — {book.author}
            </option>
          ))}
        </select>

        <button type="submit">Solicitar reserva</button>
      </form>

      {message && (
        <p className="reservation-message">{message}</p>
      )}

      {reservations.length > 0 && (
        <div className="reservation-list">
          <h3>Reservas solicitadas</h3>

          {reservations.map((reservation) => (
            <div key={reservation.id} className="reservation-item">
              <strong>{reservation.bookTitle}</strong>
              <span>{reservation.email}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ReservationForm