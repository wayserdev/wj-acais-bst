# Documentação do projeto — WJ Açaís

**Universidade de Rio Verde (UniRV) — Campus Rio Verde**
Engenharia de Software — 5º período | Estrutura de Dados 2
Professor: Vinícius Martinez de Oliveira

| Integrante | Matrícula |
|---|---|
| Wayser Henrique de Faria Lopes | *24207SFT043* |
| Pedro Marques Moura | *24207SFT007* |
| Jhonathan Batista Faria | *24207SFT042* |

Estrutura de dados: **Árvore Binária de Busca (BST)**. *A atribuição pelo professor ainda precisa ser confirmada.*

---

## Sumário

1. [Contextualização e objetivo](#1-contextualização-e-objetivo)
2. [Visão geral da arquitetura](#2-visão-geral-da-arquitetura)
3. [Requisitos funcionais (RF)](#3-requisitos-funcionais-rf)
4. [Requisitos não funcionais (RNF)](#4-requisitos-não-funcionais-rnf)
5. [Regras de validação](#5-regras-de-validação)
6. [Implementação da BST](#6-implementação-da-bst)
7. [Análise de complexidade](#7-análise-de-complexidade)
8. [Persistência local](#8-persistência-local)
9. [Visualização da árvore](#9-visualização-da-árvore)
10. [Referência da API](#10-referência-da-api)
11. [Manual do usuário](#11-manual-do-usuário)
12. [Testes e rastreabilidade](#12-testes-e-rastreabilidade)
13. [Limitações conhecidas e melhorias futuras](#13-limitações-conhecidas-e-melhorias-futuras)
14. [Glossário](#14-glossário)
15. [Conclusão](#15-conclusão)

---

## 1. Contextualização e objetivo

Um pequeno comércio de açaí precisa cadastrar seus produtos e consultá-los rapidamente pelo código. O sistema usa uma **árvore binária de busca implementada manualmente** como estrutura central do catálogo. Cada produto tem **código único** (chave da árvore), **nome** e **preço**.

O objetivo acadêmico é mostrar como uma estrutura de dados resolve um problema prático sem bibliotecas prontas de árvores, com visualização dos nós e das ligações esquerda/direita.

**O que o sistema faz:** cadastro, busca, remoção, três percursos, mínimo/máximo, altura, quantidade, visualização gráfica e armazenamento no navegador.

**O que o sistema não faz:** vendas, controle de estoque, pagamentos, usuários/senhas, banco de dados remoto ou sincronização entre dispositivos.

## 2. Visão geral da arquitetura

O código está dividido em três camadas, cada uma em um arquivo. As dependências vão de cima para baixo:

```text
┌─────────────────────────────┐
│ src/interface.js            │  DOM: eventos, mensagens, tabela, desenho SVG
└──────────────┬──────────────┘
               │ usa
┌──────────────▼──────────────┐
│ src/catalogo.js             │  Validação da entrada, exemplos, localStorage
└──────────────┬──────────────┘
               │ usa
┌──────────────▼──────────────┐
│ src/bst.js                  │  Classes No e BST e seus algoritmos
└─────────────────────────────┘
```

| Arquivo | Responsabilidade | Depende do DOM? |
|---|---|---|
| `index.html` | Estrutura da página; carrega os scripts na ordem `bst.js` → `catalogo.js` → `interface.js` | — |
| `style.css` | Layout responsivo e cores | — |
| `src/bst.js` | Nós e algoritmos da árvore | Não |
| `src/catalogo.js` | Converte texto digitado em dados válidos, exemplo, salvar/restaurar | Não |
| `src/interface.js` | Liga botões e formulários às operações e redesenha a tela | Sim |
| `tests/bst.test.js` | Testes automatizados de `bst.js` e `catalogo.js` | Não |
| `docs/RESULTADO-TESTES.txt` | Saída (formato TAP) da última execução dos testes | — |

`bst.js` e `catalogo.js` funcionam tanto no navegador (expondo `BST`, `Catalogo`, `lerCodigo` e `lerPreco` no escopo global) quanto no Node.js (via `module.exports`). É isso que permite testá-los sem navegador.

## 3. Requisitos funcionais (RF)

| ID | Requisito | Comportamento esperado |
|---|---|---|
| RF01 | Cadastrar produto | Receber código inteiro positivo, nome de 1 a 80 caracteres e preço não negativo com até duas casas decimais; inserir o nó na posição ordenada. Rejeitar código repetido. |
| RF02 | Buscar produto | Localizar por código comparando chaves a partir da raiz. Destacar o nó e a linha da tabela. Informar quando não encontrado. |
| RF03 | Remover produto | Excluir por código após confirmação, tratando nó folha, nó com um filho e nó com dois filhos. Informar quando o código não existe. |
| RF04 | Percurso em-ordem | Listar produtos visitando esquerda → raiz → direita (ordem crescente de código). |
| RF05 | Percurso pré-ordem | Listar produtos visitando raiz → esquerda → direita. |
| RF06 | Percurso pós-ordem | Listar produtos visitando esquerda → direita → raiz. |
| RF07 | Consultar mínimo e máximo | Mostrar automaticamente o menor e o maior código, com o nome do produto, ou "—" quando a árvore está vazia. |
| RF08 | Consultar altura e quantidade | Mostrar altura em arestas (vazia = −1) e total de produtos. |
| RF09 | Visualizar árvore | Desenhar nós com o código, linhas entre pai e filho e os rótulos **E**/**D**. O nome e o preço aparecem ao passar o mouse. |
| RF10 | Carregar exemplo | Inserir os sete produtos de demonstração. Se o catálogo não estiver vazio, pedir confirmação antes de substituí-lo. |
| RF11 | Limpar catálogo | Excluir todos os produtos após confirmação. |
| RF12 | Persistir catálogo | Após cada alteração, salvar no navegador em pré-ordem, preservando o formato da árvore. Avisar o usuário se não conseguir salvar ou restaurar. |

## 4. Requisitos não funcionais (RNF)

| ID | Requisito | Critério de aceitação |
|---|---|---|
| RNF01 | Tecnologia | HTML, CSS e JavaScript nativo; nenhuma dependência externa para executar. |
| RNF02 | Implementação manual | Nós com referências `esq`/`dir` e algoritmos próprios; nenhuma biblioteca de árvore ou busca. |
| RNF03 | Complexidade | Inserção, busca, remoção e extremos em O(h); percursos e altura em O(n). Pior caso O(n) em árvore degenerada. |
| RNF04 | Usabilidade | Campos com rótulo, mensagens em português, confirmação antes de excluir e indicação visual do estado. |
| RNF05 | Robustez | Rejeitar código, nome ou preço inválidos e códigos repetidos. Tratar árvore vazia, chave inexistente, armazenamento indisponível e dados corrompidos sem travar a página. |
| RNF06 | Portabilidade | Rodar em navegador moderno (Chrome, Edge, Firefox) no Windows, Linux ou macOS, sem servidor externo. |
| RNF07 | Organização | Estrutura de dados, regras da aplicação e interface em arquivos separados (ver seção 2). |
| RNF08 | Privacidade | Dados guardados só no navegador, sem envio pela rede. Não usar com dados confidenciais. |
| RNF09 | Testabilidade | Testes automatizados executáveis com Node.js 18 ou posterior, sem instalar pacotes. |
| RNF10 | Responsividade | Layout adaptável a telas pequenas, com rolagem na área da árvore e na tabela. |
| RNF11 | Acessibilidade | Região de mensagens com `aria-live`, SVG com `role="img"` e `aria-label`, campos associados a `<label>`. |
| RNF12 | Precisão monetária | Preços guardados como inteiros em centavos (`precoCentavos`), sem erros de arredondamento de ponto flutuante. |

## 5. Regras de validação

As regras ficam em `src/catalogo.js` (`lerCodigo`, `lerPreco`, `Catalogo.cadastrar`). A própria `BST.inserir` repete as verificações essenciais.

| Campo | Aceita | Rejeita | Exemplos |
|---|---|---|---|
| **Código** | Apenas dígitos (espaços nas pontas são ignorados); valor > 0 e ≤ 9.007.199.254.740.991 (`Number.MAX_SAFE_INTEGER`) | Vazio, zero, negativo, decimal, notação científica, letras | `50` ✔ · `007` ✔ (vira 7) · `0` ✘ · `1.2` ✘ · `1e3` ✘ |
| **Nome** | 1 a 80 caracteres depois de remover os espaços das pontas | Vazio ou só espaços; mais de 80 caracteres | `Açaí 400 ml` ✔ · `"   "` ✘ |
| **Preço** | Inteiro ou decimal com até 2 casas, separador `,` ou `.` | Negativo, mais de 2 casas, separador de milhar, número começando ou terminando com separador | `18,90` ✔ (1890 centavos) · `0` ✔ · `1.234` ✘ · `1.000,00` ✘ · `,5` ✘ · `-1` ✘ |

### Mensagens exibidas ao usuário

| Situação | Mensagem |
|---|---|
| Código inválido | Informe um código inteiro positivo. |
| Nome inválido | Informe um nome de 1 a 80 caracteres. |
| Preço inválido | Informe um preço válido, com até duas casas decimais. |
| Preço acima do limite | Preço fora do limite. |
| Código repetido | Já existe um produto com esse código. |
| Busca sem resultado | Produto não encontrado. |
| Remoção de código inexistente | Produto não encontrado para remoção. |
| Falha ao salvar | *(mensagem da operação)* + "Alteração mantida nesta sessão; não foi possível salvar no navegador." |
| Falha ao restaurar | Não foi possível restaurar o catálogo. Os dados desta sessão podem não ser persistidos. |

## 6. Implementação da BST

### 6.1 Nó e invariante

```js
class No {
  produto;   // { codigo, nome, precoCentavos } — cópia própria do objeto
  esq;       // No | null — subárvore com códigos menores
  dir;       // No | null — subárvore com códigos maiores
}
```

A classe `BST` guarda `raiz` (No ou `null`) e `total` (quantidade de nós).

**Invariante:** para todo nó *x*, todos os códigos da subárvore esquerda são menores que `x.produto.codigo` e todos os da direita são maiores. Não há códigos repetidos.

As consultas devolvem **cópias** dos produtos (`{ ...produto }`). Assim, alterar o objeto retornado não altera a árvore e não quebra a invariante.

### 6.2 Inserção

A inserção começa na raiz e desce para a esquerda se o código novo for menor ou para a direita se for maior. O novo nó fica na primeira posição vazia. Se encontrar um código igual, a operação lança um erro e o `total` não muda. O algoritmo é iterativo (laço `while`), sem recursão.

### 6.3 Busca

A busca usa a mesma descida da inserção e para ao encontrar a chave ou chegar a `null`. Código inválido devolve `null` sem lançar erro.

### 6.4 Remoção

O algoritmo primeiro localiza o nó e o seu pai e depois trata três casos:

| Caso | O que acontece |
|---|---|
| **Folha** | O ponteiro do pai passa a ser `null`. |
| **Um filho** | O pai passa a apontar diretamente para o único filho. |
| **Dois filhos** | O algoritmo encontra o **sucessor em-ordem**, que é o menor código da subárvore direita. Copia o produto do sucessor para o nó e então remove o nó sucessor. Como o sucessor nunca tem filho esquerdo, essa segunda remoção sempre cai em um dos dois casos anteriores. |

Se o nó removido for a raiz, `this.raiz` é atualizada. No caso de dois filhos, o **nó** continua o mesmo objeto e só o **conteúdo** dele é trocado.

**Exemplo** (dados de demonstração, removendo 20 → 30 → 50):

```text
Inicial              Remove 20 (folha)    Remove 30 (1 filho)   Remove 50 (2 filhos)
       50                   50                   50                    60
     /    \               /    \               /    \                 /  \
   30      70           30      70           40      70             40    70
  /  \    /  \            \    /  \                 /  \                    \
 20  40  60  80            40 60  80               60  80                    80
```

Ao remover 50, o sucessor é 60 (menor da subárvore direita). O produto 60 sobe para a raiz e o nó original do 60, uma folha, é removido.

### 6.5 Mínimo, máximo, altura e percursos

- **Mínimo/máximo:** seguem `esq` (ou `dir`) até o fim.
- **Altura:** busca em profundidade com pilha explícita de pares `[nó, profundidade]`, guardando a maior profundidade. É medida em **arestas**: árvore vazia = −1, apenas a raiz = 0.
- **Percursos:** um único método `percurso(ordem)` com pilha explícita. Cada nó entra primeiro "para expandir" e depois é reempilhado "para visitar", na posição que define a ordem (pré: V-E-D; em: E-V-D; pós: E-D-V). Com a pilha explícita, uma árvore degenerada grande não estoura a pilha de chamadas do JavaScript.

## 7. Análise de complexidade

*n* = número de produtos; *h* = altura da árvore (entre ⌊log₂ n⌋ e n − 1).

| Operação | Tempo | Memória auxiliar |
|---|---|---|
| `inserir`, `buscar`, `remover` | O(h) | O(1) |
| `minimo`, `maximo` | O(h) | O(1) |
| `altura` | O(n) | O(h) (pilha) |
| `percurso` (pré, em, pós) | O(n) | O(h) (pilha) + O(n) (lista de saída) |
| Salvar no navegador (pré-ordem + JSON) | O(n) | O(n) |
| Restaurar (reinserção) | O(n log n) se balanceada; O(n²) se degenerada | O(n) |
| Atualizar a tela (tabela + SVG) | O(n) | O(n) |

| Formato da árvore | h | Custo de busca |
|---|---|---|
| Aproximadamente balanceada (ex.: dados de exemplo) | ≈ log₂ n | O(log n) |
| Degenerada (ex.: inserir 1, 2, 3, 4, 5 em ordem) | n − 1 | O(n) |

A BST **não se balanceia sozinha**: códigos cadastrados em ordem crescente ou decrescente formam uma "lista encadeada" e a busca deixa de ser logarítmica. Os custos O(h) valem para as operações da estrutura. Toda alteração feita pela interface também redesenha a tela e salva os dados, o que custa O(n).

A memória total da estrutura é O(n): um nó por produto.

## 8. Persistência local

| Item | Valor |
|---|---|
| Mecanismo | `window.localStorage` do navegador |
| Chave | `wj-bst-v1` |
| Formato | Array JSON de `{ codigo, nome, precoCentavos }` em **pré-ordem** |
| Quando salva | Após cadastrar, remover, carregar exemplo e limpar |
| Quando restaura | Ao abrir a página |

Exemplo do valor salvo com os dados de demonstração:

```json
[{"codigo":50,"nome":"Açaí de colher 400 ml","precoCentavos":2300},
 {"codigo":30,"nome":"Açaí de colher 300 ml","precoCentavos":1800},
 {"codigo":20,"nome":"Nutella (adicional)","precoCentavos":300},
 ...]
```

**Por que pré-ordem?** Na pré-ordem, cada nó aparece antes de todos os seus descendentes. Ao reinserir os códigos nessa ordem em uma BST vazia, cada nó volta para a mesma posição que ocupava, e a árvore restaurada fica com **a mesma forma** da original. Na em-ordem, a reinserção geraria uma árvore degenerada. Isso só funciona porque as chaves são distintas.

**Restauração atômica:** a árvore restaurada é montada à parte e só substitui a atual se todos os registros forem válidos. Se o JSON estiver corrompido, não for um array ou tiver um registro inválido ou repetido, o catálogo começa vazio e a página mostra um aviso.

**Quando o armazenamento não está disponível** (modo privativo restrito, bloqueio de cookies ou certas políticas com `file://`): a aplicação continua funcionando só na memória, e cada alteração avisa que não foi salva.

## 9. Visualização da árvore

O desenho é um SVG gerado em `interface.js`, função `desenhar()`:

- **Posição horizontal:** o índice do nó no percurso em-ordem × 112 px. Assim, a ordem da esquerda para a direita é sempre a ordem crescente dos códigos e os nós nunca se sobrepõem.
- **Posição vertical:** a profundidade do nó × 84 px.
- **Tamanho do SVG:** largura ≈ `total × 112` px e altura ≈ `(altura + 1) × 84` px. A área tem rolagem quando o desenho é maior que a tela.
- **Ligações:** uma linha do pai para cada filho, com o rótulo **E** (esquerdo) ou **D** (direito).
- **Destaque:** o nó encontrado na última busca fica verde e a linha correspondente da tabela é destacada. O destaque é removido em qualquer alteração do catálogo.
- **Detalhes:** passe o mouse sobre um nó para ver código, nome e preço (elemento `<title>` do SVG).

## 10. Referência da API

### `BST` (`src/bst.js`)

| Membro | Retorno | Descrição |
|---|---|---|
| `new BST()` | — | Cria árvore vazia (`raiz = null`, `total = 0`). |
| `BST.chaveValida(codigo)` | `boolean` | `true` se for inteiro seguro e > 0. |
| `inserir(produto)` | cópia do produto | Insere `{ codigo, nome, precoCentavos }`. **Lança erro** se a chave, o nome ou o preço forem inválidos ou se o código já existir. Remove os espaços das pontas do nome. |
| `buscar(codigo)` | cópia ou `null` | `null` se não existir ou se a chave for inválida. |
| `remover(codigo)` | `boolean` | `true` se removeu e `false` se não existia ou se a chave for inválida. |
| `minimo()` / `maximo()` | cópia ou `null` | `null` em árvore vazia. |
| `altura()` | `number` | Em arestas; −1 se vazia. |
| `percurso(ordem = 'em')` | `Array` de cópias | `ordem` ∈ `'pre' \| 'em' \| 'pos'`. **Lança erro** para outro valor. |
| `raiz`, `total` | — | Campos públicos (somente leitura por convenção). |

### `Catalogo` e funções auxiliares (`src/catalogo.js`)

| Membro | Retorno | Descrição |
|---|---|---|
| `lerCodigo(valor)` | `number` | Converte o texto digitado em código. **Lança erro** se for inválido (seção 5). |
| `lerPreco(valor)` | `number` (centavos) | Converte `"18,90"` → `1890`. **Lança erro** se for inválido. |
| `new Catalogo(storage)` | — | Tenta restaurar de `storage` (interface de `localStorage`). Em caso de falha, preenche `aviso`. |
| `arvore` | `BST` | Árvore atual. |
| `aviso` | `string` | Vazio ou mensagem de falha na restauração. |
| `cadastrar(codigo, nome, preco)` | cópia do produto | Recebe **textos** do formulário, valida e insere. |
| `carregarExemplo()` | — | Substitui a árvore pelos sete produtos de demonstração. |
| `limpar()` | — | Substitui a árvore por uma vazia. |
| `salvar()` | `string` | `''` em caso de sucesso; texto de aviso em caso de falha. |

> `cadastrar`, `carregarExemplo` e `limpar` **não salvam sozinhos**. Quem chama (a interface) precisa chamar `salvar()` depois.

## 11. Manual do usuário

### 11.1 Requisitos

- Navegador atualizado: Chrome, Edge ou Firefox.
- (Opcional) Node.js 18 ou superior, só para rodar os testes.
- (Opcional) Python 3, só para abrir por um servidor local.

### 11.2 Instalação e abertura

1. No GitHub, clique em **Code › Download ZIP** e extraia a pasta (ou use `git clone`).
2. Abra `index.html` com um duplo clique.
3. Se o catálogo não ficar salvo ao reabrir a página, use um servidor local:
   ```sh
   python -m http.server 8000      # Windows: py -m http.server 8000
   ```
   Depois acesse `http://localhost:8000`.

### 11.3 Conhecendo a tela

| Área | O que mostra |
|---|---|
| Cabeçalho | Logo e identificação do sistema. |
| Botões **Carregar exemplo** / **Limpar catálogo** | Ações sobre o catálogo inteiro. |
| Indicadores | Produtos cadastrados, altura (arestas), menor e maior código. |
| Barra de mensagem | Resultado da última ação (fica vermelha em caso de erro). |
| Lateral esquerda | Formulário **Cadastrar produto** e painel **Buscar ou remover**. |
| Visualização da árvore | Desenho dos nós com ligações E/D (com rolagem). |
| Percursos e produtos | Seletor de ordem, sequência de códigos e tabela de produtos. |

### 11.4 Cadastrar

1. Em **Cadastrar produto**, digite o código `90`, o nome `Açaí especial` e o preço `25,00`.
2. Clique em **Adicionar produto**.
3. O nó aparece na árvore, a linha aparece na tabela e os indicadores são atualizados. O formulário é limpo.

Código repetido, preço negativo, preço com mais de duas casas ou nome vazio geram mensagem de erro (ver seção 5), e nada é alterado.

### 11.5 Buscar

1. Em **Buscar ou remover**, digite `90` e clique em **Buscar**.
2. O painel mostra `90 — Açaí especial — R$ 25,00`, e o nó e a linha da tabela ficam destacados.
3. Um código inexistente mostra "Código *X* não encontrado."

### 11.6 Remover

1. Digite o código e clique em **Remover**.
2. Confirme na caixa de diálogo. Se cancelar, nada muda.
3. O produto sai da árvore e da tabela e os vínculos são reorganizados.

Se o código não existir, o sistema avisa e não abre a confirmação.

### 11.7 Percursos e indicadores

Clique em **Carregar exemplo**. Os códigos são inseridos nesta ordem: 50, 30, 70, 20, 40, 60, 80.

| Produto | Código | Preço |
|---|---|---|
| Açaí de colher 400 ml | 50 | R$ 23,00 |
| Açaí de colher 300 ml | 30 | R$ 18,00 |
| Açaí de colher 500 ml | 70 | R$ 28,00 |
| Nutella (adicional) | 20 | R$ 3,00 |
| Açaí batido 500 ml | 40 | R$ 18,00 |
| Morango (adicional) | 60 | R$ 3,00 |
| Banana (adicional) | 80 | R$ 3,00 |

Resultado esperado: **7 produtos, altura 2, mínimo 20, máximo 80.** Troque a **Ordem de visita** e confira:

| Percurso | Sequência |
|---|---|
| Em-ordem | 20 → 30 → 40 → 50 → 60 → 70 → 80 |
| Pré-ordem | 50 → 30 → 20 → 40 → 70 → 60 → 80 |
| Pós-ordem | 20 → 40 → 30 → 60 → 80 → 70 → 50 |

### 11.8 Roteiro de demonstração das remoções

Carregue o exemplo de novo e remova, nesta ordem:

| Passo | Remover | Caso | Em-ordem depois | Raiz | Total |
|---|---|---|---|---|---|
| 1 | 20 | Folha | 30, 40, 50, 60, 70, 80 | 50 | 6 |
| 2 | 30 | Um filho (40) | 40, 50, 60, 70, 80 | 50 | 5 |
| 3 | 50 | Dois filhos → sucessor 60 | 40, 60, 70, 80 | 60 | 4 |

Por fim, busque `50` para confirmar que foi removido. (Os desenhos de cada passo estão na seção 6.4.)

### 11.9 Demonstração de árvore degenerada

Limpe o catálogo e cadastre os códigos 1, 2, 3, 4 e 5 nessa ordem. A árvore vira uma "escada" para a direita, com **altura 4** (= n − 1). Esse é o pior caso descrito na seção 7.

### 11.10 Limpeza e armazenamento

- **Limpar catálogo** apaga tudo após confirmação. A árvore vazia mostra altura −1 e "—" no mínimo e no máximo.
- **Carregar exemplo** substitui os dados atuais (pede confirmação se houver produtos).
- Ao reabrir no **mesmo navegador e no mesmo endereço**, os dados são recuperados.
- Não há sincronização entre navegadores ou dispositivos. **Não use como único registro de informações comerciais reais.**

### 11.11 Solução de problemas

| Problema | Causa provável | O que fazer |
|---|---|---|
| Dados somem ao reabrir | O navegador bloqueia `localStorage` para `file://` ou está em modo privativo | Use o servidor local (11.2) e uma janela normal. |
| Aviso "Não foi possível restaurar o catálogo" | Armazenamento bloqueado ou dados salvos corrompidos | Veja a seção 13 antes de fazer novas alterações. |
| Árvore muito larga | Muitos produtos (cada um ocupa 112 px) | Use a rolagem horizontal da área da árvore. |
| Página em branco ou sem resposta | Scripts não carregados (pasta `src/` ausente ou renomeada) | Mantenha a estrutura de pastas original. |

## 12. Testes e rastreabilidade

### 12.1 Como executar

Na pasta do projeto:

```sh
node --test tests/bst.test.js
```

Use o caminho do arquivo como acima. A última execução registrada (`docs/RESULTADO-TESTES.txt`) teve **12 testes, 12 aprovados, 0 falhas**.

### 12.2 Casos de teste

| # | Teste | O que verifica | Requisitos |
|---|---|---|---|
| T01 | estrutura vazia sem exceções | Altura −1, busca/remoção/mín/máx em árvore vazia | RF02, RF03, RF07, RF08, RNF05 |
| T02 | inserção ordenada, busca, duplicidade e chave inválida | Ordem, busca existente/inexistente, rejeição de repetidos e negativos | RF01, RF02, RNF05 |
| T03 | três percursos, mínimo, máximo e altura | Sequências dos dados de exemplo | RF04–RF08 |
| T04 | remoção de folha | Caso 1 | RF03 |
| T05 | remoção com um filho à esquerda ou à direita | Caso 2, nos dois lados | RF03 |
| T06 | remoção de raiz com dois filhos e sucessor que possui filho | Caso 3, com sucessor que tem filho direito | RF03 |
| T07 | remoção com sucessor direto e raiz com zero ou um filho | Sucessor = filho direito; esvaziar a árvore | RF03 |
| T08 | árvore degenerada e altura em arestas | Pior caso, altura n − 1 | RF08, RNF03 |
| T09 | validação de dados digitados | `lerCodigo`, `lerPreco` e nome vazio | RF01, RNF05 |
| T10 | persistência restaura a topologia e permite limpar | A pré-ordem salva é igual à restaurada | RF10, RF11, RF12 |
| T11 | falha de armazenamento e dados corrompidos não causam crash | JSON inválido e `setItem` que falha | RF12, RNF05 |
| T12 | sequência de operações mantém ordenação e quantidade | 11 remoções seguidas comparadas a um `Set` de referência | RF03, RF04 |

### 12.3 Verificação manual

**RF09** (visualização) e as confirmações da interface não têm testes automatizados. Para verificá-los, siga as seções 11.4 a 11.10 e confira mensagens, desenho, sequências e indicadores. O grupo deve registrar o resultado dessa verificação (data, navegador, ok/falha) e corrigir as falhas antes da entrega.

## 13. Limitações conhecidas e melhorias futuras

Pontos encontrados na revisão do código. Nenhum deles impede o funcionamento descrito acima.

| # | Limitação | Impacto | Sugestão |
|---|---|---|---|
| L1 | Sem balanceamento automático | Inserções em ordem degradam a busca para O(n) | Implementar AVL ou rubro-negra como extensão. |
| L2 | Depois de uma restauração com falha, a próxima alteração **sobrescreve** a chave `wj-bst-v1` | Os dados antigos (corrompidos, mas talvez recuperáveis) são perdidos | Copiar o valor original para uma chave de backup antes de sobrescrever. |
| L3 | A mensagem "Não foi possível restaurar" também aparece quando o `localStorage` não existe | Pode confundir: não há dado corrompido, apenas armazenamento indisponível | Diferenciar as duas mensagens. |
| L4 | A restauração não aplica o limite de 80 caracteres do nome | Dados editados manualmente no navegador podem ter nomes maiores | Mover a regra dos 80 caracteres para `BST.inserir` ou para a restauração. |
| L5 | Não há edição de produto | Para alterar nome ou preço é preciso remover e cadastrar de novo | Adicionar uma operação "atualizar" (busca O(h) + troca dos dados). |
| L6 | Largura do SVG cresce linearmente com *n* | Catálogos grandes exigem muita rolagem | Zoom ou compactação horizontal. |
| L7 | Códigos com zeros à esquerda (`007`) são aceitos e viram `7` | Pode surpreender o usuário | Avisar ou rejeitar zeros à esquerda. |

## 14. Glossário

| Termo | Significado |
|---|---|
| **BST** | *Binary Search Tree*, ou árvore binária de busca. |
| **Chave** | Valor usado para ordenar e localizar os nós; aqui, o código do produto. |
| **Folha** | Nó sem filhos. |
| **Altura** | Número de arestas no caminho mais longo da raiz até uma folha. |
| **Profundidade** | Número de arestas da raiz até o nó. |
| **Sucessor em-ordem** | Próximo nó na ordem crescente, ou seja, o menor nó da subárvore direita. |
| **Árvore degenerada** | Árvore em que cada nó tem no máximo um filho; funciona como uma lista. |
| **Topologia** | Formato da árvore: quem é pai e quem é filho de quem. |

## 15. Conclusão

O catálogo WJ Açaís aplica uma BST a um problema real: localizar produtos por código sem percorrer todos os registros. O projeto implementa inserção, busca, remoção nos três casos, percursos, extremos, altura e visualização, tudo sem bibliotecas. A análise e o exemplo degenerado mostram que a eficiência depende da altura da árvore. Esse é o principal motivo para existirem árvores autobalanceadas. A separação entre estrutura de dados, regras da aplicação e interface permitiu testar a lógica isoladamente com 12 testes automatizados e facilita a manutenção e futuras extensões.
