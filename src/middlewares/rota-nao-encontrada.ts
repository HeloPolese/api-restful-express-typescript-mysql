import { StatusHttp } from "../tipos/statusHttp";
import { Request, Response } from "express";

export function rotaNaoEncontrada(req:Request, res: Response): void {
    res.status(StatusHttp.naoEncontrado).json({erro: `Rota ${req.method} ${req.path} não encontrada`});
}
