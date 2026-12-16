import { Button } from '@/components/ui/button'

function FilterBar({ genres, generoAtivo, onFiltrar }) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genero) => {
        const ativo = genero === generoAtivo
        return (
          <Button
            key={genero}
            variant={ativo ? 'default' : 'outline'}
            aria-pressed={ativo}
            onClick={() => onFiltrar(genero)}
            className="rounded-sm border-marrom uppercase tracking-widest focus-visible:ring-2"
          >
            {genero}
          </Button>
        )
      })}
    </div>
  )
}

export default FilterBar
