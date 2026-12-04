
import { NextFunction, Request, response, Response } from "express";
import { ErroHttp } from "./ErroHttp";
import { ErroNegocio, TipoErroNegocio } from "../erros/erro-negocio";
import { StatusHttp } from "../tipos/statusHttp";
import { ambiente } from "../config/ambiente";

const STATUS_POR_TIPO: Record<TipoErroNegocio, StatusHttp> = {
    'nao-encontrado' : StatusHttp.naoEncontrado,
    'conflito' : StatusHttp.conflito,
    'regra-violada': StatusHttp.entidadeInvalida
}

export function tratarErros(erro: unknown,req: Request, res: Response, next: NextFunction): void { //erro é passado primeiro
    if (res.headersSent) {
        next(erro);
        return;
    }

    if (erro instanceof ErroHttp) {
        res.status(erro.status).json({erro: erro.message});
        return;
    }

    if (erro instanceof ErroNegocio) {
        res.status(STATUS_POR_TIPO[erro.tipoErro]).json({erro: erro.message});
        return;
    }

    if (erro instanceof Error && 'status' in erro && typeof erro.status === 'number' && erro.status < 500) {
        res.status(erro.status).json({erro: erro.message});
        return;
    }

    if (ambiente.emProducao) {
        res.status(StatusHttp.erroInterno).json({erro: 'Erro interno do servidor'});
        return;
    }


    res.status(StatusHttp.erroInterno).json({erro: 'Erro interno do servidor', detalhe: String(erro)});
    
}