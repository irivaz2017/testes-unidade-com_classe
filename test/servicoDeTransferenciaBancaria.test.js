import ServicoDeTransferenciaBancaria from "../src/servicoDeTransferenciaBancaria.js";
import assert from 'node:assert';

describe('Classe de Servico de Transferencia Bancaria',() => {
    it('Validar que a transferencia e adicionada a lista de transferencias', function(){
      //Arrange
        const servicoDeTransferenciaBancaria = new ServicoDeTransferenciaBancaria();

      //Act
          servicoDeTransferenciaBancaria.transferir('Julinho','Julio', 100000.00);
          const transferencias = servicoDeTransferenciaBancaria.consultar();
          const minhaTransferencia = transferencias.at(-1);

      //Assert
        assert.equal(minhaTransferencia.remetente,'Julinho');
        assert.equal(minhaTransferencia.destinatario,'Julio');
        assert.equal(minhaTransferencia.valorTransferencia, 100000.00);

    });
});

