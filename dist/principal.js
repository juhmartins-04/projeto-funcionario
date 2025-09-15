"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const date_fns_1 = require("date-fns");
const locale_1 = require("date-fns/locale");
class Pessoa {
    constructor(nome, dataNascimento) {
        this.nome = nome;
        this.dataNascimento = dataNascimento;
    }
}
class Funcionario extends Pessoa {
    constructor(nome, dataNascimento, salario, funcao) {
        super(nome, dataNascimento);
        this.salario = salario;
        this.funcao = funcao;
    }
}
function formatarValor(valor) {
    return valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function calcularIdade(dataNascimento) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - dataNascimento.getFullYear();
    const mes = hoje.getMonth() - dataNascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {
        idade--;
    }
    return idade;
}
function main() {
    // 3.1 - Inserir funcionários conforme tabela
    const funcionarios = [
        new Funcionario('Maria', new Date(2000, 9, 18), 2009.44, 'Operador'), // 18/10/2000
        new Funcionario('João', new Date(1990, 4, 12), 2284.38, 'Operador'), // 12/05/1990
        new Funcionario('Caio', new Date(1961, 4, 2), 9836.14, 'Coordenador'), // 02/05/1961
        new Funcionario('Miguel', new Date(1988, 9, 14), 19119.88, 'Diretor'), // 14/10/1988
        new Funcionario('Alice', new Date(1995, 0, 5), 2234.68, 'Recepcionista'), // 05/01/1995
        new Funcionario('Heitor', new Date(1999, 10, 19), 1582.72, 'Operador'), // 19/11/1999
        new Funcionario('Arthur', new Date(1993, 2, 31), 4071.84, 'Contador'), // 31/03/1993
        new Funcionario('Laura', new Date(1994, 6, 8), 3017.45, 'Gerente'), // 08/07/1994
        new Funcionario('Heloísa', new Date(2003, 4, 24), 1606.85, 'Eletricista'), // 24/05/2003
        new Funcionario('Helena', new Date(1996, 8, 2), 2799.93, 'Gerente'), // 02/09/1996
    ];
    // 3.2 - Remover João
    const indexJoao = funcionarios.findIndex(f => f.nome.toLowerCase() === 'joão');
    if (indexJoao !== -1) {
        funcionarios.splice(indexJoao, 1);
    }
    // 3.3 - Imprimir todos os funcionários formatados
    console.log('Lista de funcionários:');
    funcionarios.forEach(f => {
        const dataFormatada = (0, date_fns_1.format)(f.dataNascimento, 'dd/MM/yyyy', { locale: locale_1.ptBR });
        console.log(`Nome: ${f.nome}, Data Nascimento: ${dataFormatada}, Salário: R$ ${formatarValor(f.salario)}, Função: ${f.funcao}`);
    });
    // 3.4 - Aplicar aumento de 10%
    funcionarios.forEach(f => {
        f.salario = parseFloat((f.salario * 1.1).toFixed(2));
    });
    console.log('\nApós aumento de 10%:');
    funcionarios.forEach(f => {
        console.log(`Nome: ${f.nome}, Salário: R$ ${formatarValor(f.salario)}`);
    });
    // 3.5 - Agrupar por função
    const agrupados = funcionarios.reduce((acc, f) => {
        if (!acc[f.funcao]) {
            acc[f.funcao] = [];
        }
        acc[f.funcao].push(f);
        return acc;
    }, {});
    // 3.6 - Imprimir agrupados por função
    console.log('\nFuncionários agrupados por função:');
    for (const funcao in agrupados) {
        console.log(`Função: ${funcao}`);
        agrupados[funcao].forEach(f => {
            const dataFormatada = (0, date_fns_1.format)(f.dataNascimento, 'dd/MM/yyyy', { locale: locale_1.ptBR });
            console.log(`  Nome: ${f.nome}, Data Nascimento: ${dataFormatada}, Salário: R$ ${formatarValor(f.salario)}`);
        });
    }
    // 3.8 - Aniversariantes de outubro e dezembro
    console.log('\nFuncionários com aniversário em outubro e dezembro:');
    funcionarios
        .filter(f => {
        const mes = f.dataNascimento.getMonth() + 1;
        return mes === 10 || mes === 12;
    })
        .forEach(f => {
        const dataFormatada = (0, date_fns_1.format)(f.dataNascimento, 'dd/MM/yyyy', { locale: locale_1.ptBR });
        console.log(`Nome: ${f.nome}, Data Nascimento: ${dataFormatada}`);
    });
    // 3.9 - Funcionário com maior idade
    const maisVelho = funcionarios.reduce((ant, atual) => atual.dataNascimento < ant.dataNascimento ? atual : ant);
    const idadeMaisVelho = calcularIdade(maisVelho.dataNascimento);
    console.log(`\nFuncionário com maior idade: ${maisVelho.nome}, Idade: ${idadeMaisVelho} anos`);
    // 3.10 - Funcionários em ordem alfabética
    console.log('\nFuncionários em ordem alfabética:');
    funcionarios
        .slice()
        .sort((a, b) => a.nome.localeCompare(b.nome))
        .forEach(f => console.log(f.nome));
    // 3.11 - Total dos salários
    const totalSalarios = funcionarios.reduce((acc, f) => acc + f.salario, 0);
    console.log(`\nTotal dos salários: R$ ${formatarValor(totalSalarios)}`);
    // 3.12 - Quantos salários mínimos ganha cada funcionário
    const salarioMinimo = 1212.0;
    console.log('\nSalários em salários mínimos:');
    funcionarios.forEach(f => {
        const qtd = (f.salario / salarioMinimo).toFixed(2);
        console.log(`Nome: ${f.nome}, Salários mínimos: ${qtd}`);
    });
}
main();
