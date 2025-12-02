import { Database } from "./database";
const rl = require("readline-sync");

const db = Database.getInstance();

while (true) {
    console.log("\n=== SISTEMA DE CADASTRO LEGADO (TS + Singleton) ===");
    console.log("1 - Cadastrar novo");
    console.log("2 - Listar cadastros");
    console.log("3 - Sair");

    let opcao = rl.question("Opcao: ");

    if (opcao === "1") {
        console.log("\n--- Novo Cadastro ---");

        let nome = rl.question("Nome: ");
        let idade = rl.question("Idade: ");
        let email = rl.question("Email: ");

        db.adicionarRegistro({ nome, idade, email });
        console.log("\nCadastro salvo!");
    }

    else if (opcao === "2") {
        console.log("\n--- Lista de Cadastros ---");
        console.log(db.listar());
    }

    else if (opcao === "3") {
        console.log("Saindo...");
        break;
    }

    else {
        console.log("Opcao invalida.");
    }
}
