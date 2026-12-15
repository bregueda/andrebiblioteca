import { useEffect, useState } from 'react'
import { eventBus } from '../eventBus'

const LIMITE = 8

const mensagens = {
  emprestimo: ({ titulo }) => `Empréstimo: "${titulo}"`,
  devolucao: ({ titulo }) => `Devolução: "${titulo}"`,
  reserva: ({ titulo, email }) => `Reserva de "${titulo}" para ${email}`,
  'consulta-iniciada': ({ busca }) => `Consulta iniciada: "${busca}"`,
  'consulta-concluida': ({ titulo }) => `Consulta concluída: "${titulo}"`,
  'consulta-falhou': ({ busca }) => `Nenhum resultado para "${busca}"`,
}

function ActivityPanel() {
  const [atividades, setAtividades] = useState([])

  useEffect(() => {

    const cancelar = Object.keys(mensagens).map((evento) =>
      eventBus.on(evento, (dados) => {
        const nova = {
          id: `${Date.now()}-${Math.random()}`,
          texto: mensagens[evento](dados),
          hora: new Date().toLocaleTimeString('pt-BR'),
        }

        setAtividades((anteriores) => [nova, ...anteriores].slice(0, LIMITE))
      })
    )

    return () => cancelar.forEach((cancela) => cancela())
  }, [])

  return (
    <section className="activity-panel">
      <h2>Atividade recente</h2>

      {atividades.length === 0 ? (
        <p>Nenhuma atividade ainda. Empreste, reserve ou consulte um livro.</p>
      ) : (
        <ul>
          {atividades.map((atividade) => (
            <li className="activity-item" key={atividade.id}>
              <span>{atividade.texto}</span>
              <time>{atividade.hora}</time>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ActivityPanel