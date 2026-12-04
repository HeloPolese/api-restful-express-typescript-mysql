import { StatusHttp } from "../tipos/statusHttp";

export class ErroHttp extends Error{
    status: StatusHttp;

    constructor(status: StatusHttp, mensagem: string){
        super(mensagem); 
        this.status = status;
    }
}