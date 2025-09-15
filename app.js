const express = require("express"); // Importa a biblioteca Express, que cria o servidor web.
const app = express(); // Cria uma instância do aplicativo Express.
const PORT = 8081; // Define a porta em que o servidor irá rodar.
const fs = require("fs"); //Importa a biblioteca FileSystem para manipular os arquivos json.
const path = require("path"); //Importa a biblioteca Path para utilizar de caminhos lógicos nos arquivos.

app.use(express.json()); // Esse middleware permite que a gente receba dados em JSON no body das requisições.

// Caminho do arquivo onde vamos guardar os usuários cadastrados.
const usersFilePath = path.join(__dirname, "./db/usuarios.json");

// Função simples pra validar os dados de um usuário.
function validarUsuario(nome, email, senha) {
    if (nome && nome.length >= 3 && email && email.includes("@") && senha && senha.length >= 4) {
        return true; // Retorna true se tudo estiver ok.
    } else {
        return false; // Retorna false se alguma validação falhar.
    }
}

// Rota para cadastrar um novo usuário.
app.post("/alunos/notas", (req, res) => {
    try {
        // Pegamos os dados que vieram do body (formulário).
        const { nome, email, senha } = req.body.formulario;

        // Se os dados forem inválidos, já retornamos o erro.
        if (!validarUsuario(nome, email, senha)) {
            return res.status(400).json({ 
                message: "Dados inválidos. O nome deve ter no mínimo 3 caracteres, o email deve conter '@' e a senha no mínimo 4 caracteres." 
            });
        }

        // Criamos um objeto com os dados do novo usuário.
        const novoUsuario = { nome, email, senha };

        let usuarios = [];

        // Verifica se já existe o arquivo de usuários.
        if (fs.existsSync(usersFilePath)) {
            const dados = fs.readFileSync(usersFilePath, 'utf8'); // Lê o conteúdo do arquivo.
            if (dados) {
                usuarios = JSON.parse(dados); // Converte o JSON em objeto.
            }
        }

        // Adiciona o novo usuário na lista de usuários.
        usuarios.push(novoUsuario);

        // Reescreve o arquivo com o novo usuário incluso.
        fs.writeFileSync(usersFilePath, JSON.stringify(usuarios, null, 2), 'utf8');

        // Retorna sucesso com o usuário criado.
        res.status(201).json({ message: "Usuário criado com sucesso.", usuario: novoUsuario });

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