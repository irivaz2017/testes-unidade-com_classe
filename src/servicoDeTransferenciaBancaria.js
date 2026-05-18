 export default class ServicoDeTransferenciaBancaria{
  #transferencias //Propriedade
  
  constructor(){ //Primeiro metodo a ser executado quando usar a Classe
    this.#transferencias = []; //atribuicao de uma lista vazia no //construtor
  }
  
  transferir(de, para, valor){ //Metodo
    this.#transferencias.push({
      remetente: de,
      destinatario: para,
      valorTransferencia: valor
    });
  }  
  consultar(){
      return this.#transferencias;
  }  
}