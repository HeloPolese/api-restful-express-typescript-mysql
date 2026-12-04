import { ambiente } from "./config/ambiente";
import express from "express";
import { rotaNaoEncontrada } from "./middlewares/rota-nao-encontrada";
import { tratarErros } from "./middlewares/tratarErros";
import { rotas } from "./rotas/rotas";
import { registrarRequisicao } from "./middlewares/registrar-requisicao";
import swaggerUi from 'swagger-ui-express';
import { documentacao } from './config/documentacao';


export const app = express();

app.get('/docs/openapi.json', (req, res)=> {
    res.json(documentacao);
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(documentacao));

app.use(express.json({
    limit: ambiente.limiteCorpo
}));

app.disable('x-powered-by');
app.use(registrarRequisicao);

app.use(rotas);

app.use(rotaNaoEncontrada);
app.use(tratarErros);
