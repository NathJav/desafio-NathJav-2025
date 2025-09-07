import { AbrigoAnimais } from "./abrigo-animais.js";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  // Novos testes

  test('Deve rejeitar brinquedos inválidos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO', 
      'RATO,MORDEDOR', 
      'Lulu'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  })

  test('Deve rejeitar brinquedos repetidos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO', 
      'RATO,RATO,CAIXA', 
      'Lulu'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  })

  test('Deve rejeitar entrada inválida', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      '',
      2,
      {}
    );

    expect(resultado.erro).toBe('Entrada inválida');
    expect(resultado.lista).toBeFalsy()
  })

  test('Brinquedos de LOCO podem estar desordenados desde que tenha LOCO companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,SKATE,CAIXA,NOVELO',
      'LASER,BOLA',
      'Bola,Loco'
    );

    expect(resultado.lista[0]).toBe('Bola - pessoa 1')
    expect(resultado.lista[1]).toBe('Loco - pessoa 1')
    expect(resultado.lista.length).toBe(2)
    expect(resultado.erro).toBeFalsy();
  })

  test('Brinquedos de LOCO devem estar em ordem se nao tiver companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,SKATE',
      'SKATE,RATO',
      'Loco'
    );
    expect(resultado.lista[0]).toBe('Loco - pessoa 2')
    expect(resultado.lista.length).toBe(1)
    expect(resultado.erro).toBeFalsy();
  })

  test('Gatos nao compartilham brinquedo se já houver outro animal adotado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,LASER',
      'Rex,Zero'
    );
    expect(resultado.lista[0]).toBe('Rex - pessoa 1')
    expect(resultado.lista[1]).toBe('Zero - abrigo')
    expect(resultado.lista.length).toBe(2)
    expect(resultado.erro).toBeFalsy();
  })

  test('Gatos nao compartilham brinquedos com novos animais adotados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,LASER',
      'Zero,Rex'
    );
    expect(resultado.lista[0]).toBe('Rex - abrigo')
    expect(resultado.lista[1]).toBe('Zero - pessoa 1')
    expect(resultado.lista.length).toBe(2)
    expect(resultado.erro).toBeFalsy();
  })

  test('Loco nao deve ser escolhido se pessoa ja tiver um gato com mesmo briquedo', ()=> {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO,BOLA',
      'SKATE,LASER,RATO',
      'Zero,Loco'
    );
    expect(resultado.lista[0]).toBe('Loco - pessoa 2')
    expect(resultado.lista[1]).toBe('Zero - pessoa 1')
    expect(resultado.lista.length).toBe(2)
    expect(resultado.erro).toBeFalsy();
  })
  
  test('Se ambas pessoas tiverem possibilidade de adotar o mesmo animal entao este fica no abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,LASER,BOLA',
      'Zero,Rex'
    );
    expect(resultado.lista[0]).toBe('Rex - abrigo')
    expect(resultado.lista[1]).toBe('Zero - abrigo')
    expect(resultado.lista.length).toBe(2)
    expect(resultado.erro).toBeFalsy();
  })
});
