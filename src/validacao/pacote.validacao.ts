import { PacoteNovo, Pacote, PacoteParcial, FiltroPacote } from "../tipos/pacote";


export function lerTexto(texto: unknown): String | undefined{
    if (typeof texto !== 'string' || texto.trim() === '') {
        return undefined;
    }

    return String(texto);
}


export function lerInteiro(numero:unknown): number | undefined {
    if (!Number.isInteger(numero) || Number(numero) < 0) {
        return undefined;   
    }

    return Number(numero);
}

export function ehPacoteNovo(dados:unknown): dados is PacoteNovo  {
    if (typeof dados !== 'object' || dados === null) {
        return false;
    }

    const canditado = dados as Record<string, unknown>;

    return (
        (typeof canditado.destino === 'string' && canditado.destino.trim() !== '') &&
        (typeof canditado.dataSaida === 'string' && canditado.dataSaida.trim() !== '') &&
        typeof canditado.dias === 'number' &&
        typeof canditado.preco === 'number' &&
        typeof canditado.vagas === 'number' &&
        (typeof canditado.descricao === 'string' || typeof canditado.descricao === 'undefined') &&
        typeof canditado.ativo === 'boolean'
    );
}


export function ehPacoteParcial(dados: unknown): dados is PacoteParcial {
    if (typeof dados !== 'object' || dados === null) {
        console.log(1)
        return false;
    }


    const candidato = dados as Record<string, unknown>;

    return (
        (typeof candidato.destino === 'string' || candidato.destino === undefined) &&
        (typeof candidato.dataSaida === 'string' || candidato.dataSaida === undefined) &&
        (typeof candidato.dias === 'number' ||  candidato.dias === undefined) &&
        (typeof candidato.preco === 'number' || candidato.preco === undefined) &&
        (typeof candidato.vagas === 'number' || candidato.vagas === undefined) &&
        (typeof candidato.descricao === 'string' || candidato.descricao === undefined) &&
        (typeof candidato.ativo === 'boolean' || candidato.ativo === undefined)
    )
}

export function ehIdValido(id:string): number | undefined {
    const identificacao = Number(id);

    if (identificacao <= 0 || !Number.isInteger(identificacao)) {
        return undefined;
    }

    return identificacao;
}


export function obterFiltros(valor: unknown): FiltroPacote {

    const filtro = valor as Record<string,unknown>;

    return {
        busca: filtro.busca,
        precoMin: filtro.precoMin,
        precoMax: filtro.precoMax,
        ordem: filtro.ordem,
        ativo: filtro.ativo,
        direcao: filtro.direcao,
        pagina: filtro.pagina,
        limite: filtro.limite
    } as FiltroPacote;
}