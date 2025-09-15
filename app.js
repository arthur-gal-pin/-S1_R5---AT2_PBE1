const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/alunos/notas", (req, res) => {
    try {
        const nome = req.body.aluno.nome;
        const notas = req.body.aluno.notas;
        let soma = 0;
        let situacao;

        notas.forEach(nota => {
            soma += nota;
        });

        let media = soma / notas.length;

        if (media >= 6) {
            situacao = "APROVADO";
        } else {
            situacao = "REPROVADO";
        }

        res.status(200).json({ 
            nome, 
            media, 
            situacao 
        });

    } catch (error) {
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao verificar as notas." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
