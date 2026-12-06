export enum StatusHttp{
    ok = 200,
    criado = 201,
    semConteudo = 204,
    requisicaoMalFormatada = 400,
    naoEncontrado = 404,
    metodoNaoPermitido = 405,
    conflito = 409,
    tipoNaoSuportado = 415,
    entidadeInvalida = 422,
    erroInterno = 500,
}