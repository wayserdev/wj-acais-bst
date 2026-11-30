/* Regras da aplicação e persistência local. */
(function(root) {
  const BST = typeof module !== 'undefined' && module.exports ? require('./bst').BST : root.BST;
  const exemplos = [ [50,'Açaí de colher 400 ml',2300], [30,'Açaí de colher 300 ml',1800], [70,'Açaí de colher 500 ml',2800], [20,'Nutella (adicional)',300], [40,'Açaí batido 500 ml',1800], [60,'Morango (adicional)',300], [80,'Banana (adicional)',300] ].map(([codigo,nome,precoCentavos]) => ({codigo,nome,precoCentavos}));
  function lerCodigo(valor) {
    const s = String(valor).trim(); const n = Number(s);
    if (!/^\d+$/.test(s) || !BST.chaveValida(n)) throw new Error('Informe um código inteiro positivo.');
    return n;
  }
  function lerPreco(valor) {
    const s = String(valor).trim().replace(',', '.');
    if (!/^\d+(\.\d{1,2})?$/.test(s)) throw new Error('Informe um preço válido, com até duas casas decimais.');
    const [reais, centavos = ''] = s.split('.');
    const n = Number(reais) * 100 + Number(centavos.padEnd(2, '0'));
    if (!Number.isSafeInteger(n)) throw new Error('Preço fora do limite.');
    return n;
  }
  class Catalogo {
    constructor(storage) {
      this.storage = storage; this.arvore = new BST(); this.aviso = '';
      try {
        const dados = storage.getItem('wj-bst-v1');
        if (dados !== null) {
          const lista = JSON.parse(dados);
          if (!Array.isArray(lista)) throw new Error('Formato inválido');
          const restaurada = new BST(); lista.forEach(p => restaurada.inserir(p)); this.arvore = restaurada;
        }
      } catch { this.aviso = 'Não foi possível restaurar o catálogo. Os dados desta sessão podem não ser persistidos.'; }
    }
    salvar() {
      try { this.storage.setItem('wj-bst-v1', JSON.stringify(this.arvore.percurso('pre'))); return ''; }
      catch { return ' Alteração mantida nesta sessão; não foi possível salvar no navegador.'; }
    }
    cadastrar(codigo,nome,preco) {
      if (typeof nome !== 'string' || !nome.trim() || nome.trim().length > 80) throw new Error('Informe um nome de 1 a 80 caracteres.');
      return this.arvore.inserir({codigo:lerCodigo(codigo),nome,precoCentavos:lerPreco(preco)});
    }
    carregarExemplo() { const nova = new BST(); exemplos.forEach(p => nova.inserir(p)); this.arvore = nova; }
    limpar() { this.arvore = new BST(); }
  }
  const api = { Catalogo, lerCodigo, lerPreco };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else Object.assign(root,api);
})(globalThis);
