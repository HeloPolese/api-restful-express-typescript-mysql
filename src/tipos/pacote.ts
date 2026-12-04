export interface Pacote{
    id: number,
    destino: string,
    dataSaida: string,
    dias: number,
    preco: number,
    vagas: number,
    descricao?: string,
    ativo: boolean
}

export type PacoteNovo = Omit<Pacote,'id'>;

export type PacoteParcial = Partial<PacoteNovo>;

export type Direcao = 'desc' | 'cres';

export type CampoOrdenacao = 'preco' | 'dias';

export interface FiltroPacote{
    busca?: string,
    precoMin?: number,
    precoMax?: number,
    ordem?: CampoOrdenacao,
    ativo?: boolean
    direcao: Direcao,
    pagina: number,
    limite: number
}

export interface Pagina<T>{
    dados: T[],
    total: number,
    pagina: number, 
    limite: number
}