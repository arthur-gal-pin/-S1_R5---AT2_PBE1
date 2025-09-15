const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
    try {
        const numeros = req.body.numeros;
        let erros = [];

        const somaTotal = numeros.reduce((acumulador, numeroAtual) => {
            if (isNaN(numeroAtual)) {
                erros.push(numeroAtual);
                return acumulador;
            } else {
                return acumulador + parseFloat(numeroAtual);
            }
        }, 0);
        let mensagemErro = erros.length === 0 ? "Não foi encontrado nenhum erro em seu input." : `Foram encontrados os seguintes erros em seu input ${erros.join(", ")}`;

        res.status(200).json({ message: `A soma realizada pelo código resultou em ${somaTotal}. ${mensagemErro}` })

    } catch (error) {
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao realizar as somas." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
