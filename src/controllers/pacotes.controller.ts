import { ErroHttp } from "../middlewares/ErroHttp";
import * as service from "../services/pacote.service";
import { StatusHttp } from "../tipos/statusHttp";
import { ehPacoteNovo, ehIdValido, ehPacoteParcial, lerTexto, lerInteiro, obterFiltros } from "../validacao/pacote.validacao";
import { Request,Response } from "express";


const ID_INVALIDO = 'Id inválido';
const PACOTE_NAO_ENCONTRADO = 'Pacote não encontrado';
const CORPO_INVALIDO = 'Corpo inválido';


export async function listar(req:Request, res:Response):Promise<void> {
    res.status(StatusHttp.ok).json(await service.pesquisar(obterFiltros(req.query)));
}



export async function ultimasVagas(req: Request, res: Response): Promise<void> {
    res.status(StatusHttp.ok).json(await service.ultimasVagas());
}



export async function buscar(req:Request<{id: string}>, res: Response):Promise<void> {
    const id = ehIdValido(req.params.id);

    if (id === undefined) {
        throw new ErroHttp(StatusHttp.requisicaoMalFormatada, ID_INVALIDO); //throw nao res
    }

    const pacote = await service.buscar(id);

    if (pacote === undefined) {
        res.status(StatusHttp.naoEncontrado).json({erro: PACOTE_NAO_ENCONTRADO})
    }

    res.status(StatusHttp.ok).json(pacote);
}



export async function criar(req: Request,res: Response): Promise<void> {
    const corpo: unknown = req.body;

    if (!ehPacoteNovo(corpo)) {
        throw new ErroHttp(StatusHttp.entidadeInvalida, CORPO_INVALIDO);
    }

    const pacote = await service.criar(corpo);

    res.status(StatusHttp.criado).location(`/pacotes/${pacote.id}`).json('Pacote criado');
}



export async function atualizar(req: Request<{id:string}>, res: Response):Promise<void> {
    const id = ehIdValido(req.params.id);
    const corpo = req.body;

    if (id === undefined) {
        throw new ErroHttp(StatusHttp.requisicaoMalFormatada, ID_INVALIDO);
    }

    if (!ehPacoteParcial(corpo)) {
        throw new ErroHttp(StatusHttp.entidadeInvalida, CORPO_INVALIDO);
    }

    const pacote = await service.atualizar(id,corpo);

    res.status(StatusHttp.ok).json(pacote);
}



export async function substituir(req:Request<{id:string}>, res: Response):Promise<void> {
    const id = ehIdValido(req.params.id);
    const corpo: unknown = req.body;

    if (id === undefined) {
        throw new ErroHttp(StatusHttp.requisicaoMalFormatada, ID_INVALIDO);
    }

    if (!ehPacoteNovo(corpo)) {
        throw new ErroHttp(StatusHttp.entidadeInvalida, CORPO_INVALIDO);
    }

    const pacote = await service.substituir(id,corpo);

    res.status(StatusHttp.ok).json(pacote);
}



export async function remover(req: Request<{id:string}>, res: Response): Promise<void> {
    const id = ehIdValido(req.params.id);

    if (id === undefined) {
        throw new ErroHttp(StatusHttp.requisicaoMalFormatada, ID_INVALIDO);
    }

    await service.remover(id);

    res.status(StatusHttp.semConteudo).end();

}