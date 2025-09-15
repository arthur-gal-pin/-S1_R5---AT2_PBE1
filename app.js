const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
    try {
        const numeros = req.body.numeros;
        for (const numeroAtual of numeros) {
            if (isNaN(numeroAtual)) {
                return res.status(400).json({ message: "Existem argumentos inválidos dentro do vetor." });
            }
        }

        const somaTotal = numeros.reduce((acumulador, numeroAtual) => {
            return acumulador + numeroAtual;
        }, 0);

        res.status(200).json({message: `A soma realizada pelo código resultou em ${somaTotal}`})

    } catch (error) {
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao realizar as somas." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
