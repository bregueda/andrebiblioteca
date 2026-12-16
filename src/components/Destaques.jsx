const notas = [
  { titulo: 'Acervo', texto: 'Dez livros de cinco gêneros, do clássico ao mistério.' },
  { titulo: 'Empréstimo', texto: 'Um clique para emprestar e outro para devolver.' },
  { titulo: 'Reserva', texto: 'Peça um livro indisponível só com o seu e-mail.' },
  { titulo: 'Ao vivo', texto: 'O painel registra cada ação na hora.' },
]

const inclinacoes = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']

function Destaques() {
  return (
    <section className="grade-creme mx-auto max-w-6xl p-5 text-marrom sm:p-10">
      <h2 className="max-w-md text-4xl uppercase leading-none sm:text-5xl">
        Por que ler aqui?
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {notas.map(({ titulo, texto }, i) => (
          <div key={titulo} className={`relative bg-post-it p-5 pt-8 shadow-md ${inclinacoes[i]}`}>
            <span aria-hidden className="fita absolute -top-3 left-4 h-6 w-24" />
            <h3 className="font-script text-2xl font-bold">{titulo}</h3>
            <p className="mt-1 text-sm">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Destaques
