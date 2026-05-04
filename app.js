// js/app.js (Parte da exportação)
function emitirRelatorio(dados) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text('RELATÓRIO FINANCEIRO - WEB FINANCEIRO', 10, 10);
  doc.text('------------------------------------------', 10, 15);

  let y = 25;
  dados.forEach((item) => {
    doc.text(
      `${item.CLIENTE}: R$ ${item.VALOR_BRL} - Status: ${item.STATUS}`,
      10,
      y
    );
    y += 10;
  });

  doc.save('financeiro_export.pdf');
}
