// js/services/financeiro.js

export function calcularKpis(dados) {
  const ptaxAtual = 5.15; // Poderíamos buscar de uma API, mas vamos fixar para o exemplo

  return dados.reduce((acc, item) => {
      const valorBRL = parseFloat(item.VALOR_BRL) || 0;
      const comissaoPerc = parseFloat(item.COMISSAO_PERC) || 0;

      acc.totalVendasBRL += valorBRL;
      acc.totalVendasUSD += valorBRL / ptaxAtual;
      
      if (item.STATUS === "Pago") {
          acc.comissaoRecebida += (valorBRL * comissaoPerc);
      } else {
          acc.comissaoPendente += (valorBRL * comissaoPerc);
      }

      return acc;
  }, { totalVendasBRL: 0, totalVendasUSD: 0, comissaoRecebida: 0, comissaoPendente: 0 });
}