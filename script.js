function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function calcular() {
    const prospeccoes = Number(document.getElementById('prospeccoes').value);
    const meta = Number(document.getElementById('meta').value);
    const vendas = Number(document.getElementById('vendas').value);
    const valorTotal = parseFloat(
        document
            .getElementById('valorTotal')
            .value
            .replace(/\./g, '')
            .replace(',', '.')
    );

    // Percentual da meta
    const percentualMeta = meta > 0
        ? (vendas / meta) * 100
        : 0;

    // Define faixa de comissão
    let porcentagemComissao = 3;

    if (percentualMeta >= 100) {
        porcentagemComissao = 7;
    } else if (percentualMeta >= 80) {
        porcentagemComissao = 5;
    }

    // Comissão
    const valorComissao =
        (valorTotal * porcentagemComissao) / 100;

    // Ticket médio
    const ticketMedio =
        vendas > 0
            ? valorTotal / vendas
            : 0;

    // Conversão
    const conversao =
        prospeccoes > 0
            ? (vendas / prospeccoes) * 100
            : 0;

    // Atualiza tela
    document.getElementById('percentualMeta').innerText =
        percentualMeta.toFixed(1) + '%';

    document.getElementById('faixa').innerText =
        porcentagemComissao + '%';

    document.getElementById('comissao').innerText =
        formatarMoeda(valorComissao);

    document.getElementById('ticket').innerText =
        formatarMoeda(ticketMedio);

    document.getElementById('conversao').innerText =
        conversao.toFixed(1) + '%';
}