export interface Registro {
    nome: string;
    idade: number;
    email: string;
}

import * as fs from "fs";

export class Database {
    private static instance: Database;  // Singleton
    private arquivo: string = "db.json";
    private dados: Registro[] = [];

    private constructor() {
        this.carregar();
    }

    // Pega a instância única
    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    private carregar(): void {
        if (fs.existsSync(this.arquivo)) {
            try {
                const conteudo = fs.readFileSync(this.arquivo).toString();
                this.dados = JSON.parse(conteudo);
            } catch {
                this.dados = [];
            }
        } else {
            this.dados = [];
        }
    }

    private salvar(): void {
        try {
            fs.writeFileSync(this.arquivo, JSON.stringify(this.dados, null, 4));
        } catch {
            console.log("Erro ao salvar arquivo.");
        }
    }

    public adicionarRegistro(registro: Registro): void {
        this.dados.push(registro);
        this.salvar();
    }

    public listar(): Registro[] {
        return this.dados;
    }
}
