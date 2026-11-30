/* Estrutura de dados: árvore binária de busca sem bibliotecas de árvores. */
(function (root) {
  class No {
    constructor(produto) {
      this.produto = { ...produto };
      this.esq = null;
      this.dir = null;
    }
  }
  class BST {
    constructor() { this.raiz = null; this.total = 0; }
    static chaveValida(codigo) { return Number.isSafeInteger(codigo) && codigo > 0; }
    inserir(produto) {
      if (!produto || !BST.chaveValida(produto.codigo)) throw new Error('Código deve ser um inteiro positivo.');
      if (typeof produto.nome !== 'string' || !produto.nome.trim() || !Number.isSafeInteger(produto.precoCentavos) || produto.precoCentavos < 0) throw new Error('Nome ou preço inválido.');
      const novo = new No({ codigo: produto.codigo, nome: produto.nome.trim(), precoCentavos: produto.precoCentavos });
      if (!this.raiz) this.raiz = novo;
      else {
        let atual = this.raiz;
        while (true) {
          if (novo.produto.codigo === atual.produto.codigo) throw new Error('Já existe um produto com esse código.');
          const lado = novo.produto.codigo < atual.produto.codigo ? 'esq' : 'dir';
          if (!atual[lado]) { atual[lado] = novo; break; }
          atual = atual[lado];
        }
      }
      this.total++;
      return { ...novo.produto };
    }
    buscar(codigo) {
      if (!BST.chaveValida(codigo)) return null;
      let atual = this.raiz;
      while (atual) {
        if (codigo === atual.produto.codigo) return { ...atual.produto };
        atual = codigo < atual.produto.codigo ? atual.esq : atual.dir;
      }
      return null;
    }
    remover(codigo) {
      if (!BST.chaveValida(codigo)) return false;
      let pai = null, atual = this.raiz;
      while (atual && atual.produto.codigo !== codigo) {
        pai = atual;
        atual = codigo < atual.produto.codigo ? atual.esq : atual.dir;
      }
      if (!atual) return false;
      // Dois filhos: substitui pelo sucessor em-ordem e remove o nó sucessor.
      if (atual.esq && atual.dir) {
        let paiSucessor = atual, sucessor = atual.dir;
        while (sucessor.esq) { paiSucessor = sucessor; sucessor = sucessor.esq; }
        atual.produto = { ...sucessor.produto };
        pai = paiSucessor; atual = sucessor;
      }
      // Folha: filho é null. Um filho: religa o pai ao filho existente.
      const filho = atual.esq || atual.dir;
      if (!pai) this.raiz = filho;
      else if (pai.esq === atual) pai.esq = filho;
      else pai.dir = filho;
      this.total--;
      return true;
    }
    minimo() { let n = this.raiz; if (!n) return null; while (n.esq) n = n.esq; return { ...n.produto }; }
    maximo() { let n = this.raiz; if (!n) return null; while (n.dir) n = n.dir; return { ...n.produto }; }
    altura() {
      // Altura medida em arestas: vazia = -1; folha = 0.
      if (!this.raiz) return -1;
      let maior = 0; const pilha = [[this.raiz, 0]];
      while (pilha.length) {
        const [n, h] = pilha.pop(); maior = Math.max(maior, h);
        if (n.esq) pilha.push([n.esq, h + 1]);
        if (n.dir) pilha.push([n.dir, h + 1]);
      }
      return maior;
    }
    percurso(ordem = 'em') {
      if (!['pre', 'em', 'pos'].includes(ordem)) throw new Error('Percurso inválido.');
      const saida = [], pilha = this.raiz ? [[this.raiz, false]] : [];
      while (pilha.length) {
        const [n, visitar] = pilha.pop();
        if (visitar) { saida.push({ ...n.produto }); continue; }
        const e = [n.esq, false], d = [n.dir, false], v = [n, true];
        const passos = ordem === 'pre' ? [v,e,d] : ordem === 'em' ? [e,v,d] : [e,d,v];
        for (let i = passos.length - 1; i >= 0; i--) if (passos[i][0]) pilha.push(passos[i]);
      }
      return saida;
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { BST, No };
  else root.BST = BST;
})(globalThis);
