const formulario = document.getElementById("form-pedido");
const campoErro = document.getElementById("erro");
const areaResultado = document.getElementById("resultado");

function converterPrecoParaNumero(textoPreco) {
    const apenasNumeros = textoPreco.replace("R$", "").trim().replace(".", "").replace(",", ".");
    return parseFloat(apenasNumeros);
}

function formatarReais(quantia) {
    return "R$ " + quantia.toFixed(2).replace(".", ",");
}

function obterDatasVenda() {
    const dataAtual = new Date();
    const dataPrazo = new Date();
    dataPrazo.setDate(dataAtual.getDate() + 30);

    return {
        emissao: dataAtual.toLocaleDateString("pt-BR"),
        vencimento: dataPrazo.toLocaleDateString("pt-BR")
    };
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    campoErro.textContent = "";
    areaResultado.innerHTML = "";

    const nomeCliente = document.getElementById("cliente").value.trim().toUpperCase();
    const numeroCpf = document.getElementById("cpf").value.trim();
    const nomeProduto = document.getElementById("produto").value.trim();
    const textoPreco = document.getElementById("preco").value.trim();
    const textoQtd = document.getElementById("quantidade").value.trim();
    const qtd = Number(textoQtd);

    if (!nomeCliente || !numeroCpf || !nomeProduto || !textoPreco || !textoQtd) {
        campoErro.textContent = "Preencha todos os campos.";
        return;
    }

    if (numeroCpf.length !== 14 || !numeroCpf.includes("-")) {
        campoErro.textContent = "CPF inválido.";
        return;
    }

    if (isNaN(qtd) || qtd <= 0) {
        campoErro.textContent = "A quantidade deve ser maior que zero.";
        return;
    }

    const precoUnitario = converterPrecoParaNumero(textoPreco);

    if (isNaN(precoUnitario) || precoUnitario <= 0) {
        campoErro.textContent = "Preencha todos os campos.";
        return;
    }

    const subtotal = precoUnitario * qtd;
    const desconto = qtd >= 10 ? subtotal * 0.1 : 0;
    const frete = (subtotal - desconto) >= 200 ? 0 : 15;
    const totalPagar = subtotal - desconto + frete;
    const datas = obterDatasVenda();

    areaResultado.innerHTML = `
        <div class="nota-pedido">
            <h2>Resumo da Venda</h2>
            <p><strong>Cliente:</strong> ${nomeCliente}</p>
            <p><strong>CPF:</strong> ${numeroCpf}</p>
            <p><strong>Produto:</strong> ${nomeProduto} (${qtd} un.)</p>
            <p><strong>Subtotal:</strong> ${formatarReais(subtotal)}</p>
            <p><strong>Desconto:</strong> ${formatarReais(desconto)}</p>
            <p><strong>Frete:</strong> ${frete === 0 ? "Grátis" : formatarReais(frete)}</p>
            <p><strong>Emissão:</strong> ${datas.emissao}</p>
            <p><strong>Vencimento:</strong> ${datas.vencimento}</p>
            <p class="destaque-total">Total a pagar: ${formatarReais(totalPagar)}</p>
        </div>
    `;
});
