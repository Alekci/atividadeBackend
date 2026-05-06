export class Aluno {
    id: number;
    codigo_matricula: string;
    nome_completo: string;
    situacao: string;
    acompanhamento: string;

    constructor(dadosAluno?: Partial<Aluno>) {
        if (dadosAluno) {
            Object.assign(this, dadosAluno);
        }
        if (!this.situacao) {
            this.situacao = "cursando";
        }
    }
}
