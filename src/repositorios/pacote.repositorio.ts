import { prisma } from "../config/banco";
import { FiltroPacote, Pacote, PacoteNovo, PacoteParcial, Pagina } from "../tipos/pacote";
import { Pacote as PacoteBanco } from "../generated/prisma/browser"; // modelo de pacote provido do banco de dados

function paraPacote(dados: PacoteBanco): Pacote {
  return {
    id: dados.id,
    destino: dados.destino,
    dataSaida: dados.dataSaida,
    dias: dados.dias,
    preco: Number(dados.preco),
    vagas: dados.vagas,
    descricao: dados.descricao ?? undefined,
    ativo: dados.ativo,
  };
}

function paraBoolean(valor:boolean): boolean {
    const valorString = String(valor);
    if (valorString.toLowerCase() === 'true') {
        return true;
    }
     
    return false;
}

export async function listar(): Promise<Pacote[]> {
    const pacote = await prisma.pacote.findMany();
    return pacote.map(paraPacote);
}


export async function pesquisar(filtro:FiltroPacote): Promise<Pagina<Pacote>> {
    const pagina = filtro.pagina ?? 1;
    const limite = Math.min(filtro.limite ?? 10, 100); // math.min retorna o menor numero entre os valores informados
    
    const where = {
        destino: filtro.busca ? {contains: filtro.busca} : undefined,
        preco: {gte: filtro.precoMin, lte: filtro.precoMax},        
        ativo: filtro.ativo !== undefined ? paraBoolean(filtro.ativo) : undefined
    }

    const [registros, total] = await Promise.all([
        prisma.pacote.findMany({
        where,
        orderBy: filtro.ordem ? {[filtro.ordem]: filtro.direcao} : {id: 'asc'},
        skip: (pagina - 1) * limite,
        take: limite,
    }),
    prisma.pacote.count({where}),
    ]); 


    return {       
        dados: registros.map(paraPacote),
        total,
        pagina: pagina,
        limite: limite,
    }
}


export async function buscar(id: number): Promise<Pacote | undefined> {

  const pacote = await prisma.pacote.findUnique({ where: { id } });
  return pacote ? paraPacote(pacote) : undefined;
}


export async function criar(dados: PacoteNovo): Promise<Pacote> {
  const pacote = await prisma.pacote.create({
    data: {
      destino: dados.destino,
      dataSaida: dados.dataSaida,
      dias: dados.dias,
      preco: Number(dados.preco),
      vagas: dados.vagas,
      descricao: dados.descricao ?? "",
      ativo: dados.ativo,
    },
  });
  return paraPacote(pacote);
}


export async function substituir(id:number, dados: PacoteNovo):Promise<Pacote | undefined> {
    if (!(await buscar(id))) {
        return undefined
    }

    const pacote = await prisma.pacote.update({where: {id}, 
        data:{
            destino: dados.destino,
            dataSaida: dados.dataSaida,
            dias: dados.dias,
            preco: dados.preco,
            vagas: dados.vagas,
            descricao: dados.descricao,
            ativo: dados.ativo
        }});

    return paraPacote(pacote);
}


export async function atualizar(id:number, dados: PacoteParcial): Promise<Pacote | undefined> {
    if (!(await buscar(id))) {
        return undefined;
    }

    const pacote = await prisma.pacote.update({where: {id}, 
        data:{
            destino: dados.destino,
            dataSaida: dados.dataSaida,
            dias: dados.dias,
            preco: dados.preco,
            vagas: dados.vagas,
            descricao: dados.descricao,
            ativo: dados.ativo
        }
    });

    return paraPacote(pacote);
}


export async function remover(id:number):Promise<boolean> {
   const resultado = await prisma.pacote.deleteMany({where: {id}});
   return resultado.count > 0;
}