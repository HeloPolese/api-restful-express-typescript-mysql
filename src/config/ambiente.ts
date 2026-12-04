import dotenv from "dotenv";
import {on} from "node:cluster";

dotenv.config({quiet: true});

const nodeEnv = process.env.NODE_ENV ?? 'develop'

export const ambiente = {
    porta: lerPorta(),
    nodeEnv,
    emProducao: nodeEnv === 'production',
    limiteCorpo: process.env.LIMITE_CORPO ?? '10kb',
    nomeApi: 'pacotes',
    dataBaseUrl: ehObrigatoria('DATABASE_URL')
}


function ehObrigatoria(nome:string): string{
    const valor = process.env[nome];

    if (valor === undefined || valor.trim() == '') {
        throw new Error(`Váriavel de ambiente obrigatória ausente: ${nome} `)
    }

    return valor;
}


function lerPorta(): number {
    const porta = Number(ehObrigatoria('PORTA'));

    if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
        throw new Error(`PORTA deve ser um número inteiro entre 1 e 65535`);
    }

    return porta;
}