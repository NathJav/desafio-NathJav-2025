class AbrigoAnimais {

  #dadosAnimais = [
    {nome:'Rex' , especie:'cao', favoritos:['RATO','BOLA'], seleciona: this.#selecionaCao },
    {nome:'Mimi' , especie:'gato', favoritos:['BOLA','LASER'], seleciona: this.#selecionaGato},
    {nome:'Fofo' , especie:'gato', favoritos:['BOLA','RATO','LASER'], seleciona: this.#selecionaGato},
    {nome:'Zero' , especie:'gato', favoritos:['RATO','BOLA'], seleciona: this.#selecionaGato},
    {nome:'Bola' , especie:'cao', favoritos:['CAIXA','NOVELO'], seleciona: this.#selecionaCao},
    {nome:'Bebe' , especie:'cao', favoritos:['LASER','RATO','BOLA'], seleciona: this.#selecionaCao},
    {nome:'Loco' , especie:'jabuti', favoritos:['SKATE','RATO'], seleciona: this.#selecionaLoco},
  ];

  #parseLista(str) {
    if (!str || typeof str !== 'string') return [];
    return str.split(',').map(s => s.trim()).filter(Boolean);
  }

  #semDuplicatas(lista) {
    return new Set(lista).size === lista.length;
  }

  #brinquedosValidosSet() {
    const s = new Set();
    this.#dadosAnimais.forEach(animal => {
      animal.favoritos.forEach(brinquedo => s.add(brinquedo));
    });
    return s;
  }

  #ehSubsequencia(colecao, alvo) {
    let i = 0;
    for (const item of colecao) {
      if (item === alvo[i]) i++;
      if (i === alvo.length) return true;
    }
    return alvo.length === 0;
  }

  #contemTodos(colecao, itens) {
    const s = new Set(colecao);
    return itens.every(x => s.has(x));
  }

  //bloqueia se conflitar com brinquedos de gato já adotado; depois exige ordem
  #selecionaCao(animal, pessoa) {
    const conflitaComGato = pessoa.adotados.some(a =>
      a.especie === 'gato' && a.favoritos.some(f => animal.favoritos.includes(f))
    );
    if (conflitaComGato) return false;
    return this.#ehSubsequencia(pessoa.brinquedos, animal.favoritos);
  }

  //não divide com nenhum outro animal qualquer já adotado; depois exige ordem
  #selecionaGato(animal, pessoa) {
    const usadosPorQualquer= new Set();
    pessoa.adotados
      .forEach(a => a.favoritos.forEach(f => usadosPorQualquer.add(f)));

    const conflita = animal.favoritos.some(f => usadosPorQualquer.has(f));
    if (conflita) return false;

    return this.#ehSubsequencia(pessoa.brinquedos, animal.favoritos);
  }

  //bloqueia se conflitar com brinquedos de gato já adotado;
  //com companhia ignora ordem (contemTodos), sem companhia exige ordem
  #selecionaLoco(animal, pessoa) {
    const conflitaComGato = pessoa.adotados.some(a =>
      a.especie === 'gato' && a.favoritos.some(f => animal.favoritos.includes(f))
    );
    if (conflitaComGato) return false;

    const temCompanhia = pessoa.adotados.length > 0;
    return temCompanhia
      ? this.#contemTodos(pessoa.brinquedos, animal.favoritos)
      : this.#ehSubsequencia(pessoa.brinquedos, animal.favoritos);
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = this.#parseLista(brinquedosPessoa1).map(x => x.toUpperCase());
    const pessoa2 = this.#parseLista(brinquedosPessoa2).map(x => x.toUpperCase());
    const ordem = this.#parseLista(ordemAnimais);

    if(pessoa1.length === 0 || pessoa2.length === 0 || ordem.length === 0) {
      return { erro: 'Entrada inválida'}
    }

    //valida brinqurdos
    const validos = this.#brinquedosValidosSet();  
    const brinquedosOk = 
      pessoa1.every(b => validos.has(b)) &&
      pessoa2.every(b => validos.has(b)) &&
        this.#semDuplicatas(pessoa1) &&
        this.#semDuplicatas(pessoa2);

    if (!brinquedosOk) return { erro: 'Brinquedo inválido' };
  
    //valida animais
    const nomesCatalogo = new Set(this.#dadosAnimais.map(a => a.nome));  
    const ordemOk =
      ordem.length > 0 &&
      ordem.every(n => nomesCatalogo.has(n)) &&
      this.#semDuplicatas(ordem);  
    if (!ordemOk) return { erro: 'Animal inválido' };

    //estado
    const pessoas = { 
      1: { id: 1, brinquedos: pessoa1, adotados: [], temVaga() { return this.adotados.length < 3; } },
      2: { id: 2, brinquedos: pessoa2, adotados: [], temVaga() { return this.adotados.length < 3; } },
    };
    const abrigo = [];

    const registrarAdocao = (animalMeta, pessoaId) => {
      pessoas[pessoaId].adotados.push(animalMeta);
    };

    //matching
    for (const nomeEntrada of ordem) {
      const animalMeta = this.#dadosAnimais.find(a => a.nome === nomeEntrada);

      const pessoa1Pode = pessoas[1].temVaga() &&
        animalMeta.seleciona.call(this, animalMeta, pessoas[1]);

      const pessoa2Pode = pessoas[2].temVaga() &&
        animalMeta.seleciona.call(this, animalMeta, pessoas[2]);

      if (pessoa1Pode && !pessoa2Pode) {
        registrarAdocao(animalMeta, 1);
      } else if (!pessoa1Pode && pessoa2Pode) {
        registrarAdocao(animalMeta, 2);
      } else {
        abrigo.push(animalMeta.nome); //se os dois podem, ninguém pode -> animal vai para o abrigo
      }
    }
    
    //saída
    const adocoes = [
      ...pessoas[1].adotados.map(a => ({ animal: a.nome, adotadoPor: 1 })),
      ...pessoas[2].adotados.map(a => ({ animal: a.nome, adotadoPor: 2 })),
      ...abrigo.map(nome => ({ animal: nome })),
    ];

    const lista = adocoes
      .map(it => it.adotadoPor
        ? `${it.animal} - pessoa ${it.adotadoPor}`
        : `${it.animal} - abrigo`)
      .sort((a, b) => a.localeCompare(b, 'pt-BR'));

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
