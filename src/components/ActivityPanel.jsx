import { useEffect, useState } from 'react'
import { eventBus } from '../lib/eventBus'

const LIMITE = 5

// Como cada evento vira uma frase no painel
const mensagens = {
  emprestimo: ({ titulo }) => `Empréstimo: "${titulo}"`,
  devolucao: ({ titulo }) => `Devolução: "${titulo}"`,
  reserva: ({ titulo, email }) => `Reserva de "${titulo}" para ${email}`,
  filtro: ({ genero }) => `Filtro aplicado: ${genero}`,
  'consulta-iniciada': ({ busca }) => `Consulta iniciada: "${busca}"`,
  'consulta-concluida': ({ titulo }) => `Consulta concluída: "${titulo}"`,
  'consulta-falhou': ({ busca }) => `Nenhum resultado para "${busca}"`,
}

function ActivityPanel() {
  const [atividades, setAtividades] = useState([])

  useEffect(() => {
    // Observer: o painel se inscreve em cada evento do barramento
    const cancelar = Object.keys(mensagens).map((evento) =>
      eventBus.subscribe(evento, (dados) => {
        const nova = {
          id: `${Date.now()}-${Math.random()}`,
          texto: mensagens[evento](dados),
          hora: new Date().toLocaleTimeString('pt-BR'),
        }
        // Atualização imutável: nova primeiro, só as últimas LIMITE
        setAtividades((anteriores) => [nova, ...anteriores].slice(0, LIMITE))
      })
    )
    // Cleanup: cancela todas as inscrições ao desmontar
    return () => cancelar.forEach((cancela) => cancela())
  }, [])

  return (
    <section className="mx-auto max-w-6xl bg-card p-5 text-card-foreground sm:p-10">
      <h2 className="text-4xl uppercase leading-none sm:text-5xl">Atividade recente</h2>
      {atividades.length === 0 ? (
        <p className="mt-4 font-script text-2xl">
          Nenhuma atividade ainda. Empreste, reserve ou consulte um livro.
        </p>
      ) : (
        <ul className="mt-4">
          {atividades.map((atividade) => (
            <li key={atividade.id} className="flex flex-col justify-between gap-1 border-b py-2 sm:flex-row">
              <span>{atividade.texto}</span>
              <time className="text-sm text-muted-foreground">{atividade.hora}</time>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ActivityPanel
