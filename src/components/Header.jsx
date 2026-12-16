import { Button } from '@/components/ui/button'

function Header({ total, escuro, alternarTema }) {
  return (
    <header className="grade-marrom mx-auto max-w-6xl px-4 py-14 sm:px-10">
      <div className="relative mx-auto max-w-3xl -rotate-1 rounded-2xl border-2 border-creme/70 bg-creme p-6 text-marrom shadow-2xl sm:p-8">
        {/* Clipe de papel */}
        <div aria-hidden className="absolute -top-6 left-1/2 h-12 w-9 -translate-x-1/2 rounded-md border-4 border-stone-400 bg-stone-200/60" />
        <span aria-hidden className="absolute right-6 top-4 text-3xl text-ocre">✦</span>

        <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
          <div>
            <h1 className="text-4xl uppercase leading-[0.95] sm:text-6xl">
              Biblioteca<br />Digital
            </h1>
            <p className="mt-2 font-script text-4xl font-bold leading-none">histórias para levar</p>
            {/* Some no celular, aparece a partir de sm: */}
            <p className="mt-3 hidden text-[11px] uppercase tracking-[0.2em] sm:inline-block">
              Um cantinho especial para quem ama histórias
            </p>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:w-48">
            <div aria-hidden className="codigo-barras h-14 rounded-sm" />
            <span className="text-sm font-bold">{`Empréstimos (${total})`}</span>
            <Button size="sm" onClick={alternarTema}>
              {escuro ? 'Tema claro' : 'Tema escuro'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
