import { ErroNegocio } from '../erros/erro-negocio';
import { FiltroPacote, Pacote, PacoteParcial, Pagina } from '../tipos/pacote';
import * as repositorio from '../repositorios/pacote.repositorio';
import { PacoteNovo } from '../tipos/pacote';
import { findSourceMap } from 'node:module';

export function garantirEncontrado(pacote: Pacote | undefined): Pacote {
    if (!pacote) {
        throw new ErroNegocio('nao-encontrado', 'Pacote nao encontrado');
    }
    return pacote;
}

export async function temDestinoRepetido(destino:string): Promise<void> {
    const temDestinoRepetido = (await repositorio.listar()).find((pacote)=> pacote.destino === destino);

    if (temDestinoRepetido !== undefined) {
        throw new ErroNegocio('conflito', 'Já existe um pacote com esse destino')
    }
}

export async function ultimasVagas(): Promise<Pacote[]> {
    const pacotes = await repositorio.listar();
    return pacotes.filter((pacote) => pacote.vagas <= 10);
}

function verificaData(data: string | undefined):void {
    const dataAtual = new Date().toLocaleString('pt-BR')
    if (data !== undefined && new Date(data).toLocaleString('pt-BR') <= dataAtual) {
        throw new ErroNegocio('regra-violada', 'A data de saida deve ser posterior a data atual');
    }
}


function verificaDias(dias: number | undefined): void {
    if(dias !== undefined  && dias <= 0){
        throw new ErroNegocio('regra-violada', 'A quantidade de dias deve ser maior que zero');
    }
}


function verificaPreco(preco: number | undefined): void {
    if (preco !== undefined && preco <= 0) {
        throw new ErroNegocio('regra-violada', 'O preco deve ser maior que zero');
    }
}


function verificaVagas(vagas: number | undefined): void{
    if (vagas !== undefined && vagas < 0) {
        throw new ErroNegocio('regra-violada', 'A quantidade de vagas deve ser maior ou igual à zero');
    }
}



export async function pesquisar(filtro:FiltroPacote): Promise<Pagina<Pacote>> {
    return await repositorio.pesquisar(filtro);
}

export async function buscar(id: number): Promise<Pacote | undefined> {
    return garantirEncontrado(await repositorio.buscar(id));
}


export async function criar(dados: PacoteNovo): Promise<Pacote> {
    await temDestinoRepetido(dados.destino)
    verificaPreco(dados.preco);
    verificaDias(dados.dias);
    verificaVagas(dados.vagas);
    verificaData(dados.dataSaida);

    return await repositorio.criar({...dados, descricao: dados.descricao ?? 'sem descrição'});
}


export async function atualizar(id:number, dados: PacoteParcial): Promise<Pacote | undefined> {
    if (dados.destino !== undefined) {
        await temDestinoRepetido(dados.destino);
    }
    await buscar(id);
    verificaPreco(dados.preco);
    verificaDias(dados.dias);
    verificaVagas(dados.vagas);
    verificaData(dados.dataSaida);

   return await repositorio.atualizar(id, dados);
}


export async function substituir(id:number, dados: PacoteNovo): Promise<Pacote> {
    await temDestinoRepetido(dados.destino);
    await buscar(id);
    verificaPreco(dados.preco);
    verificaDias(dados.dias);
    verificaVagas(dados.vagas);
    verificaData(dados.dataSaida);

    return garantirEncontrado(await repositorio.substituir(id, {...dados, descricao: dados.descricao ?? 'sem descrição'}));
}


export async function remover(id:number):Promise<boolean> {
    const pacote =  await buscar(id);
    if (pacote?.vagas !== undefined && pacote?.vagas > 0) {
        throw new ErroNegocio('conflito', 'Pacote com vagas não pode ser removido');
    }

    return repositorio.remover(id);
}





