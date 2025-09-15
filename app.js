const express = require("express"); // Importa a biblioteca Express, que cria o servidor web.
const app = express(); // Cria uma instância do aplicativo Express.
const PORT = 8081; // Define a porta em que o servidor irá rodar.

app.use(express.json()); // Esse middleware permite que a gente receba dados em JSON no body das requisições.

app.post("/alunos/notas", (req, res) => {
    try {
        const nome = req.body.aluno.nome;
        const notas = req.body.aluno.notas;
        let soma = 0;
        let situacao;

        notas.forEach(nota => { //Realiza a soma para todas as notas.
            soma += nota;
        });

        let media = soma / notas.length; //Tira a média das somas.

        situacao = media >= 6 ? "APROVADO" : "REPROVADO" //


        res.status(200).json({ //Printa o valor JSON na tela.
            nome,
            media,
            situacao
        });

    } catch (error) {
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao verificar as notas." });
    }
});

// Por último, inicia o servidor na porta definida.
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});