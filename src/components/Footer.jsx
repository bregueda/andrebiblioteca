function Footer() {
  return (
    <footer className="grade-marrom mx-auto max-w-6xl text-creme">
      {/* Empilha no celular, em linha a partir de sm: */}
      <div className="flex flex-col gap-2 px-5 py-8 text-xs uppercase tracking-widest sm:flex-row sm:justify-between sm:px-10">
        <p>Seg. a sex., das 8h às 18h</p>
        <p>Sáb., das 8h às 12h</p>
        <a href="#" className="underline hover:no-underline focus:outline-2 focus:outline-rosa">
          Regras de empréstimo
        </a>
      </div>
    </footer>
  )
}

export default Footer
