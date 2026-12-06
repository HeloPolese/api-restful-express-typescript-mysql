import { StatusHttp } from "../tipos/statusHttp";
import { Request, Response } from "express";

export function metodoNaoPermitido(req: Request, res:Response):void {
    res.status(StatusHttp.metodoNaoPermitido).json({erro: `Metodo ${req.method} não permitido nesta URI`});
}