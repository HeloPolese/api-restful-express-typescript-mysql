export type TipoErroNegocio = 'conflito' | 'nao-encontrado' | 'regra-violada';

export class ErroNegocio extends Error{
    tipoErro: TipoErroNegocio;

    constructor(tipoErro: TipoErroNegocio, mensagem: string){
        super(mensagem);
        this.tipoErro = tipoErro;
    }

}