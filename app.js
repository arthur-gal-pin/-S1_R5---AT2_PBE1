app.use(express.json()); // Middleware que permite trabalhar com JSON no body das requisições

// Rota POST para somar números
app.post("/soma", (req, res) => {
    try {
        const numeros = req.body.numeros; // Pega o array de números enviado no body

        // Validação: verifica se existe algum valor que não seja número
        for (const numeroAtual of numeros) {
            if (isNaN(numeroAtual)) {
                return res.status(400).json({ message: "Existem argumentos inválidos dentro do vetor." });
            }
        }

        // Faz a soma de todos os números usando reduce
        const somaTotal = numeros.reduce((acumulador, numeroAtual) => {
            return acumulador + numeroAtual;
        }, 0);

        // Retorna o resultado da soma
        res.status(200).json({ message: `A soma realizada pelo código resultou em ${somaTotal}` });

    } catch (error) {
        // Caso ocorra algum erro inesperado
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao realizar as somas." });
    }
});

// Inicializa o servidor na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});