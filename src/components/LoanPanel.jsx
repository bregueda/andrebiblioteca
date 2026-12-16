import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <Card className="rotate-1 rounded-sm bg-creme text-marrom shadow-xl">
      <CardHeader>
        <CardTitle className="font-heading text-3xl uppercase">Meus empréstimos</CardTitle>
      </CardHeader>
      <CardContent>
        {emprestimos.length === 0 ? (
          <p className="font-script text-2xl">Nenhum livro emprestado ainda.</p>
        ) : (
          emprestimos.map(({ id, title }) => (
            <div key={id} className="flex items-center justify-between gap-2 border-b border-marrom/30 py-2">
              <span className="text-sm font-bold uppercase tracking-wide">{title}</span>
              <Button variant="outline" size="sm" className="border-marrom" onClick={() => onDevolver(id)}>
                Devolver
              </Button>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}

export default LoanPanel
