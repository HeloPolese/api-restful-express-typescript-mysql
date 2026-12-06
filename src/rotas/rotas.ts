import { Router } from "express";
import { app } from "../app";
import { pacoteRotas } from "./pacote.rotas";

export const rotas = Router();

rotas.use(pacoteRotas);