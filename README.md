# WJ Açaís — Catálogo de Produtos com BST

Projeto final de Estrutura de Dados 2 — Engenharia de Software, 5º período, UniRV, Campus Rio Verde. Professor Vinícius Martinez de Oliveira.

## Integrantes

- Wayser Henrique de Faria Lopes — 24207SFT043
- Jhonathan Batista Faria — 24207SFT042
- Pedro Marques Moura — 24207SFT007

**Estrutura escolhida pelo grupo:** Árvore Binária de Busca (BST).

**Linguagens utilizadas:** HTML, CSS e JavaScript.

## Acesso ao sistema online

[Acessar o sistema WJ Açaís](https://wayserdev.github.io/wj-acais-bst/)

## Problema e solução

Um pequeno comércio de açaí precisa cadastrar e consultar produtos por código. O catálogo usa uma árvore binária de busca (BST) implementada manualmente em JavaScript. A estrutura permite inserir, buscar, excluir, listar em três ordens, consultar mínimo/máximo e medir a altura. A interface web mostra a hierarquia de nós e as ligações esquerda/direita.

## Como executar

1. Baixe ou clone o repositório e extraia o ZIP, se necessário.
2. Abra `index.html` em um navegador atualizado (Chrome, Edge ou Firefox).
3. Clique em **Carregar exemplo** para visualizar sete produtos fictícios de demonstração, ou cadastre os seus próprios produtos.

Não é preciso instalar bibliotecas. Para execução por servidor local, caso tenha Python 3, abra o terminal na pasta do projeto, execute `python -m http.server 8000` (ou `py -m http.server 8000` no Windows) e acesse `http://localhost:8000`.

A aplicação tenta guardar o catálogo no armazenamento local do navegador; a disponibilidade com arquivos locais depende do navegador. Não há banco de dados remoto, sincronização ou controle de usuários.

## Testes

Instale Node.js 18 ou posterior apenas se quiser executar os testes automatizados. Na pasta do projeto, rode:

```sh
node --test tests/bst.test.js
```

Os testes cobrem árvore vazia, inserção, busca, duplicidade, percursos, mínimo/máximo, altura, remoção nos três casos, raiz, validação e persistência.

## Organização do código

```text
wj-acais-bst/
├── index.html            # Estrutura visual
├── style.css             # Layout responsivo
├── src/
│   ├── bst.js            # Nós, referências e algoritmos da BST
│   ├── catalogo.js       # Validações e armazenamento
│   └── interface.js      # Eventos, tabela e desenho da árvore
├── tests/
│   └── bst.test.js       # Testes automatizados
└── docs/
    └── DOCUMENTACAO.md   # RF, RNF e manual do usuário
```

## Estrutura de dados

Cada nó mantém um produto, uma referência esquerda e uma direita. Chaves menores ficam à esquerda; maiores, à direita; duplicadas são rejeitadas. Na remoção de nó com dois filhos, o sucessor em-ordem (menor chave da subárvore direita) substitui o produto removido. Não se utiliza biblioteca de árvores ou de busca pronta.

Inserção, busca, remoção e mínimo/máximo custam O(h), sendo h a altura. Em uma árvore aproximadamente balanceada, O(log n); no pior caso, O(n). A BST não é auto-balanceada. Percursos e cálculo da altura custam O(n). A altura é medida em arestas: árvore vazia = -1 e folha = 0. A atualização visual e a gravação local percorrem os registros e adicionam custo O(n) por alteração; os custos O(h) referem-se às operações isoladas da estrutura.

## Documentação

Consulte [Documentação do projeto](docs/DOCUMENTACAO.md) para requisitos funcionais, não funcionais e manual completo.

## Histórico e participação

O pacote inicial não contém histórico de commits dos integrantes. Cada integrante deve revisar, testar e contribuir efetivamente com sua própria conta Git, antes da entrega. O grupo deve compreender a implementação e verificar as regras acadêmicas sobre ferramentas de IA. Este código inicial foi elaborado com auxílio do ChatGPT; revisar e registrar as contribuições reais.
