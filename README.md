# Biblioteca Digital

Catálogo de biblioteca feito em React 18 + Vite + Tailwind CSS v4 + shadcn/ui, com filtro por gênero, empréstimos, reserva por e-mail, consulta de disponibilidade e painel de atividade. Trabalho 02 de PTAC2_2, IFMS.

## Como rodar
```bash
npm install
npm run dev
```
Build de produção: `npm run build`.

## Decisões técnicas
- **Dados separados da interface:** o catálogo fica em `src/data/books.js` (10 livros, 5 gêneros).
- **Lifting state up:** `generoAtivo`, `emprestimos` e o tema vivem no `App` e descem por props.
- **Estado mínimo:** o total de empréstimos e os livros visíveis são derivados, sem estado extra.
- **Atualização imutável:** empréstimos usam spread e `filter` com atualização funcional.
- **Observer:** ações publicam eventos em `src/lib/eventBus.js` e o `ActivityPanel` se inscreve.
- **Layout só com Tailwind:** o `index.css` guarda a paleta, as fontes e decorações pequenas (grade e fita). O layout é feito com classes utilitárias.
- **shadcn/ui:** `Button`, `Input` e `Card`.

## RF7: o que aparece primeiro no console?
Ordem: `sincrono`, depois `microtask`, depois `macrotask`.

```js
console.log('sincrono')
Promise.resolve().then(() => console.log('microtask'))
setTimeout(() => console.log('macrotask'), 0)
```
1. O `console.log('sincrono')` roda direto na **call stack**.
2. O `.then` vai para a fila de **microtasks**, que o event loop esvazia assim que a call stack fica livre.
3. O callback do `setTimeout` vai para a fila de **macrotasks**, que só é atendida depois das microtasks, mesmo com atraso 0.

## Diagrama do Observer
```mermaid
flowchart LR
  A[BookCard / App / ReservationForm] -- emit --> B[(eventBus)]
  B -- subscribe --> C[ActivityPanel]
  C -- cleanup no unmount --> B
```
| Evento | Quem emite |
|---|---|
| emprestimo, devolucao, filtro | App |
| reserva | ReservationForm |
| consulta-iniciada, -concluida, -falhou | BookCard |

## Capturas de tela
![Desktop](docs/desktop.png)
![Celular](docs/celular.png)
![Tema escuro](docs/escuro.png)

## Commits
[cole aqui a saída de `git log --oneline`]
