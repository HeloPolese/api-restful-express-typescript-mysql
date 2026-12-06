import { Router } from "express";
import * as controller from "../controllers/pacotes.controller";
import { metodoNaoPermitido } from "../middlewares/metodo-nao-permitido";

export const pacoteRotas = Router();

pacoteRotas.get('/pacotes/ultimas-vagas', controller.ultimasVagas);


pacoteRotas.route('/pacotes')
.get(controller.listar)
.post(controller.criar)
.all(metodoNaoPermitido);


pacoteRotas.route('/pacotes/:id')
.get(controller.buscar)
.delete(controller.remover)
.patch(controller.atualizar)
.put(controller.substituir)
.all(metodoNaoPermitido);

