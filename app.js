const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");
const path = require("path");

app.use(express.json());

const usersFilePath = path.join(__dirname, "./db/usuarios.json");

function validarUsuario(nome, email, senha) {
    if (nome && nome.length >= 3 && email && email.includes("@") && senha && senha.length >= 4) {
        return true;
    } else {
        return false;
    }
}

app.post("/alunos/notas", (req, res) => {
    try {
        const { nome, email, senha } = req.body.formulario;

        if (!validarUsuario(nome, email, senha)) {
            return res.status(400).json({ message: "Dados inválidos. O nome deve ter no mínimo 3 caracteres, o email deve conter '@' e a senha no mínimo 4 caracteres." });
        }

        const novoUsuario = { nome, email, senha };

        let usuarios = [];

        if (fs.existsSync(usersFilePath)) {
            const dados = fs.readFileSync(usersFilePath, 'utf8');
            if (dados) {
                usuarios = JSON.parse(dados);
            }
        }

        usuarios.push(novoUsuario);

        fs.writeFileSync(usersFilePath, JSON.stringify(usuarios, null, 2), 'utf8');

        res.status(201).json({ message: "Usuário criado com sucesso.", usuario: novoUsuario });

    } catch (error) {
        console.error("Erro interno do servidor:", error);
        res.status(500).json({ message: "Erro interno do servidor ao criar usuário." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});