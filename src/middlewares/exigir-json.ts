import { NextFunction } from "express";
import { Request, Response } from "express";
import { StatusHttp } from "../tipos/statusHttp";


export function exigirJson(req: Request, res: Response, next: NextFunction): void {
    if (!req.is('application/json')) {
        res.status(StatusHttp.tipoNaoSuportado).json({erro: 'O corpo deve ser enviado com Content-Type: application/json'});
    }
    next();
}