/* Camada de interface: manipula o DOM, sem implementar regras da árvore. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  let storage; try { storage = window.localStorage; } catch { storage = null; }
  const catalogo = new Catalogo(storage);
  let destaque = null;
  const moeda = p => (p.precoCentavos / 100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const mensagem = (texto, erro = false) => { $('mensagem').textContent = texto; $('mensagem').classList.toggle('error', erro); };
  const tratar = fn => { try { fn(); } catch (e) { mensagem(e.message,true); } };
  function desenhar() {
    const destino = $('arvore'); destino.replaceChildren();
    const a = catalogo.arvore;
    if (!a.raiz) { const p = document.createElement('p'); p.className='empty'; p.textContent='Árvore vazia. Cadastre um produto para começar.'; destino.append(p); return; }
    // A posição horizontal segue em-ordem; a vertical segue a profundidade.
    const ns = 'http://www.w3.org/2000/svg';
    const criar = (tag, attrs, texto) => { const e = document.createElementNS(ns,tag); for (const [k,v] of Object.entries(attrs)) e.setAttribute(k,v); if (texto !== undefined) e.textContent=texto; return e; };
    const pos = new Map(); a.percurso('em').forEach((p,i) => pos.set(p.codigo, 65 + i*112));
    const svg = criar('svg',{width:Math.max(150,a.total*112+18),height:(a.altura()+1)*84+22,role:'img','aria-label':'Árvore por código, com filhos E e D'});
    const nos = [], pilha = [[a.raiz,0]];
    while (pilha.length) {
      const [n,h] = pilha.pop(); const x=pos.get(n.produto.codigo), y=40+h*84; nos.push([n,x,y]);
      for (const [lado,filho] of [['E',n.esq],['D',n.dir]]) if (filho) {
        const fx=pos.get(filho.produto.codigo), fy=y+84;
        svg.append(criar('line',{x1:x,y1:y,x2:fx,y2:fy,stroke:'#b8a3c9','stroke-width':2}));
        svg.append(criar('text',{x:(x+fx)/2,y:(y+fy)/2-5,'text-anchor':'middle',fill:'#6e647a','font-size':11},lado)); pilha.push([filho,h+1]);
      }
    }
    for (const [n,x,y] of nos) {
      const ativo = n.produto.codigo===destaque; const g=criar('g',{}); g.append(criar('title',{},`${n.produto.codigo} — ${n.produto.nome} — ${moeda(n.produto)}`));
      const chave=String(n.produto.codigo); g.append(criar('rect',{x:x-51,y:y-17,width:102,height:34,rx:10,fill:ativo?'#e0f0ad':'#552481',stroke:ativo?'#7b9b37':'#552481'}));
      g.append(criar('text',{x,y:y+4,'text-anchor':'middle','font-size':chave.length>12?9:13,'font-weight':700,fill:ativo?'#334016':'white'},chave)); svg.append(g);
    }
    destino.append(svg);
  }
  function atualizar() {
    const a = catalogo.arvore, min=a.minimo(), max=a.maximo();
    $('total').textContent=a.total; $('altura').textContent=a.altura();
    $('minimo').textContent=min?.codigo??'—'; $('maximo').textContent=max?.codigo??'—';
    $('minNome').textContent=min?.nome??''; $('maxNome').textContent=max?.nome??'';
    const produtos=a.percurso($('ordem').value); $('sequencia').textContent=produtos.length?produtos.map(p=>p.codigo).join(' → '):'Nenhum código para exibir.';
    $('lista').replaceChildren();
    if (!produtos.length) { const tr=document.createElement('tr'), td=document.createElement('td'); td.colSpan=3;td.textContent='Nenhum produto cadastrado.';tr.append(td);$('lista').append(tr); }
    for (const p of produtos) { const tr=document.createElement('tr'); if(p.codigo===destaque)tr.className='highlight'; for(const v of [p.codigo,p.nome,moeda(p)]) { const td=document.createElement('td');td.textContent=v;tr.append(td); } $('lista').append(tr); }
    desenhar();
  }
  function alteracao(texto) { destaque=null; $('resultado').textContent='Nenhuma consulta realizada.'; const aviso=catalogo.salvar(); atualizar(); mensagem(texto+aviso,Boolean(aviso)); }
  $('cadastro').addEventListener('submit', e=>{e.preventDefault();tratar(()=>{const p=catalogo.cadastrar($('codigo').value,$('nome').value,$('preco').value);$('cadastro').reset();alteracao(`Produto ${p.codigo} cadastrado com sucesso.`);});});
  $('buscar').addEventListener('click',()=>tratar(()=>{const c=lerCodigo($('consulta').value),p=catalogo.arvore.buscar(c);destaque=p?c:null; $('resultado').textContent=p?`${p.codigo} — ${p.nome} — ${moeda(p)}`:`Código ${c} não encontrado.`;atualizar();mensagem(p?'Produto localizado.':'Produto não encontrado.',!p);}));
  $('remover').addEventListener('click',()=>tratar(()=>{const c=lerCodigo($('consulta').value);if(!catalogo.arvore.buscar(c)){destaque=null;atualizar();$('resultado').textContent=`Código ${c} não encontrado.`;mensagem('Produto não encontrado para remoção.',true);return;}if(!window.confirm(`Remover o produto ${c}?`))return;catalogo.arvore.remover(c);alteracao(`Produto ${c} removido com sucesso.`);}));
  $('ordem').addEventListener('change',atualizar);
  $('exemplo').addEventListener('click',()=>tratar(()=>{if(catalogo.arvore.total && !window.confirm('Substituir o catálogo atual pelos produtos de exemplo?'))return;catalogo.carregarExemplo();alteracao('Catálogo de exemplo carregado.');}));
  $('limpar').addEventListener('click',()=>tratar(()=>{if(!window.confirm('Apagar todos os produtos?'))return;catalogo.limpar();alteracao('Catálogo limpo.');}));
  atualizar(); if(catalogo.aviso)mensagem(catalogo.aviso,true);
})();
