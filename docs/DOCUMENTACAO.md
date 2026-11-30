# Documentação do projeto — WJ Açaís

**Universidade de Rio Verde (UniRV)**  
Engenharia de Software — 5º período | Estrutura de Dados 2  
Professor: Vinícius Martinez de Oliveira  
Integrantes: Wayser Henrique de Faria Lopes, Pedro Marques e Jhonathan Batista.  
Matrículas: a informar no README.  
Estrutura escolhida pelo grupo: Árvore Binária de Busca (BST) — atribuição pelo professor a confirmar.

## 1. Contextualização e objetivo

O sistema foi pensado para um pequeno comércio que precisa organizar produtos e facilitar a consulta por código. A BST é o motor do catálogo: cada produto possui código único, nome e preço. O objetivo é demonstrar como uma estrutura de dados pode resolver um problema prático sem usar bibliotecas prontas de árvores. O escopo é um catálogo local, não um sistema de vendas, estoque ou pagamento.

## 2. Requisitos funcionais (RF)

| ID | Requisito | Comportamento esperado |
|---|---|---|
| RF01 | Cadastrar produto | Receber código inteiro positivo, nome e preço não negativo e inserir o nó em posição ordenada. |
| RF02 | Buscar produto | Localizar por código usando comparações na árvore e destacar o resultado. Informar quando não encontrado. |
| RF03 | Remover produto | Excluir por código mediante confirmação, contemplando nó folha, nó com um filho e nó com dois filhos. |
| RF04 | Percurso em-ordem | Exibir produtos em ordem crescente de código: esquerda, raiz e direita. |
| RF05 | Percurso pré-ordem | Visitar raiz, esquerda e direita. |
| RF06 | Percurso pós-ordem | Visitar esquerda, direita e raiz. |
| RF07 | Consultar mínimo e máximo | Mostrar automaticamente os produtos de menor e maior código, quando existirem. |
| RF08 | Consultar altura e quantidade | Mostrar altura em arestas e total de produtos. |
| RF09 | Visualizar árvore | Mostrar nós, códigos, conexões e indicação E/D dos filhos. |
| RF10 | Carregar exemplo | Inserir sete produtos de demonstração, substituindo o catálogo após confirmação quando não vazio. |
| RF11 | Limpar catálogo | Excluir todos os produtos mediante confirmação. |
| RF12 | Persistir catálogo | Tentar salvar localmente os dados após alterações, preservando a topologia via pré-ordem, e avisar sobre falhas. |

## 3. Requisitos não funcionais (RNF)

| ID | Requisito | Critério |
|---|---|---|
| RNF01 | Tecnologia | HTML, CSS e JavaScript nativo; sem dependências externas de execução. |
| RNF02 | Implementação manual | Nós com referências esquerda/direita e algoritmos próprios; sem biblioteca de árvore. |
| RNF03 | Complexidade | Operações de inserção, busca, remoção e extremos O(h); percursos e altura O(n). Pior caso O(n) em árvore degenerada. |
| RNF04 | Usabilidade | Campos rotulados, mensagens em português, confirmação de exclusões, indicação visual do estado atual. |
| RNF05 | Robustez | Rejeitar duplicidade, código inválido, preço inválido e nome vazio; tratar árvore vazia, chave inexistente e falhas de armazenamento. |
| RNF06 | Portabilidade | Executar em navegador moderno no Windows, Linux ou macOS; sem necessidade de servidor externo. |
| RNF07 | Organização | Separar a estrutura, as regras da aplicação e a interface em arquivos distintos. |
| RNF08 | Privacidade | Dados do catálogo armazenados no navegador, sem comunicação remota; não inserir dados confidenciais. |
| RNF09 | Testabilidade | Disponibilizar testes automatizados executáveis com Node.js 18 ou posterior. |
| RNF10 | Responsividade | Layout adaptável a telas pequenas e áreas com rolagem para árvore e tabela. |

## 4. Implementação e complexidade

A classe `No` armazena o produto e referências `esq` e `dir`. A classe `BST` mantém a raiz e a contagem. A inserção percorre os filhos até uma posição livre; a busca compara a chave com a do nó atual; a remoção religa referências e, quando existem dois filhos, substitui o produto pelo sucessor em-ordem. Percursos e altura utilizam pilhas explícitas para evitar dependência de recursão profunda. O armazenamento guarda a sequência em pré-ordem, que, reinserida em uma BST com chaves distintas, reproduz a topologia original.

| Operação | Tempo |
|---|---|
| Inserção, busca, remoção, mínimo e máximo | O(h) |
| Pré-ordem, em-ordem, pós-ordem e altura | O(n) |
| Desenho, tabela e salvamento | O(n), considerando tamanho limitado de cada registro |
| Restauração por reinserção | O(n log n) em árvore aproximadamente balanceada; O(n²) no pior caso |

A memória da estrutura é O(n). Não há balanceamento automático; por isso, uma sequência crescente de inserções pode transformar a árvore em uma cadeia. O custo das operações isoladas não inclui a renderização da interface nem a gravação no navegador.

## 5. Manual do usuário

### 5.1 Instalação e abertura

Baixe o repositório pelo GitHub (Code > Download ZIP), extraia a pasta e abra `index.html` em navegador atualizado. Não há instalação obrigatória. Se o navegador restringir o armazenamento de arquivos locais, use um servidor local conforme explicado no README.

### 5.2 Conhecendo a tela

O cabeçalho identifica o sistema. Os quatro indicadores mostram quantidade, altura, menor e maior código. Na lateral há formulários de cadastro e consulta. A seção de visualização apresenta os nós da árvore; abaixo, o seletor de percurso e a tabela exibem os produtos. A árvore e a tabela podem ser roladas quando necessário.

### 5.3 Cadastrar

No formulário de cadastro, digite código `90`, nome `Açaí especial` e preço `25,00`. Clique em **Adicionar produto**. O produto aparece no nó e na tabela, e os indicadores são atualizados. Um código já cadastrado, preço negativo ou nome vazio gera mensagem de erro.

### 5.4 Buscar

Digite o código `90` no campo de consulta e clique em **Buscar**. O produto é identificado pelo nome e preço; seu nó e linha ficam destacados. Uma chave inexistente gera mensagem de não encontrado.

### 5.5 Remover

Digite o código no campo de consulta, clique em **Remover** e confirme. O sistema exclui o produto e reorganiza os vínculos da árvore. A operação vale para os três casos de remoção. Cancelar a confirmação mantém os dados.

### 5.6 Percursos e indicadores

Clique em **Carregar exemplo** para inserir, nesta ordem, 50, 30, 70, 20, 40, 60 e 80. A árvore terá sete nós, altura 2, mínimo 20 e máximo 80. Selecione cada percurso para observar as sequências:

- Em-ordem: 20, 30, 40, 50, 60, 70, 80.
- Pré-ordem: 50, 30, 20, 40, 70, 60, 80.
- Pós-ordem: 20, 40, 30, 60, 80, 70, 50.

### 5.7 Demonstração das remoções

Recarregue os exemplos. Remova 20 (folha); depois 30 (um filho, 40); depois 50 (dois filhos, substituído pelo sucessor 60). O resultado em-ordem deverá ser 40, 60, 70, 80. A raiz será 60, e o total será 4. Busque 50 para verificar que foi excluído.

### 5.8 Limpeza e armazenamento

**Limpar catálogo** remove todos os produtos após confirmação. **Carregar exemplo** substitui os dados existentes após confirmação. Ao fechar e reabrir no mesmo navegador e origem, os dados são recuperados se o armazenamento estiver disponível. A árvore vazia apresenta altura -1 e extremos sem valor. Não há sincronização entre dispositivos. Não use como único armazenamento de informações comerciais reais.

## 6. Testes e verificação

Execute `node --test tests/bst.test.js`. Os testes automatizados verificam os algoritmos e a lógica de aplicação. Para verificar a interface em seu próprio navegador, execute os passos da seção 5 e confirme as mensagens, os desenhos, as sequências e os indicadores. O trio deve registrar os resultados de sua verificação e corrigir eventuais falhas antes de enviar.

## 7. Conclusão

O catálogo mostra uma aplicação prática de BST, incluindo inserção, busca, remoção, percursos e visualização. A estrutura permite localizar produtos por código sem percorrer necessariamente todos os registros, mas a eficiência depende da altura da árvore. A separação entre estrutura de dados e interface facilita manutenção e testes.
