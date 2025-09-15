const express = require("express"); // Importa a biblioteca Express, que cria o servidor web.
const app = express(); // Cria uma instância do aplicativo Express.
const PORT = 8081; // Define a porta em que o servidor irá rodar.

app.use(express.json()); // Esse middleware permite que a gente receba dados em JSON no body das requisições.

app.post("/soma", (req, res) => {
    try {
        const numeros = req.body.numeros; //Vetor de armazenamento dos números.
        let erros = []; //Vetor de armazenamento dos erros.

        //Tenta reduzir o vetor para apenas um número.
        const somaTotal = numeros.reduce((acumulador, numeroAtual) => {
            if (isNaN(numeroAtual)) { //Caso o valor tratado atual não seja um número, o valor será jogado para o vetor de erros.
                erros.push(numeroAtual);
                return acumulador;
            } else {
                return acumulador + parseFloat(numeroAtual); //Realiza as somas.
            }
        }, 0);
        let mensagemErro = erros.length === 0 ? "Não foi encontrado nenhum erro em seu input." : `Foram encontrados os seguintes erros em seu input ${erros.join(", ")}`; //A mensagem de erro dependerá caso existam erros, ou não. Caso existam, ele fará um join de todos os erros utilizando uma virgula e um espaço.

        res.status(200).json({ message: `A soma realizada pelo código resultou em ${somaTotal}. ${mensagemErro}` })

    } catch (error) {
        // Se acontecer algum erro inesperado, cai aqui.
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao criar usuário." });
    }
});

// Por último, inicia o servidor na porta definida.
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
