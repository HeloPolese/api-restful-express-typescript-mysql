import { prisma } from "../src/config/banco";

const pacotes = [
  {
    destino: "Gramado - RS",
    dataSaida: "2027-01-15",
    dias: 5,
    preco: 1899.90,
    vagas: 20,
    descricao: "Viagem para conhecer os principais pontos turísticos de Gramado.",
    ativo: true
  },
  {
    destino: "Rio de Janeiro - RJ",
    dataSaida: "2027-02-10",
    dias: 4,
    preco: 1299.90,
    vagas: 25,
    descricao: "Passeio pelas praias e atrações turísticas do Rio de Janeiro.",
    ativo: true
  },
  {
    destino: "Porto Seguro - BA",
    dataSaida: "2027-03-05",
    dias: 7,
    preco: 2499.90,
    vagas: 15,
    descricao: "Pacote de férias com praias, passeios e lazer.",
    ativo: true
  },
  {
    destino: "Campos do Jordão - SP",
    dataSaida: "2027-04-20",
    dias: 3,
    preco: 999.90,
    vagas: 12,
    descricao: "Viagem para aproveitar o clima de montanha e a gastronomia local.",
    ativo: true
  },
  {
    destino: "Foz do Iguaçu - PR",
    dataSaida: "2027-05-12",
    dias: 5,
    preco: 1799.90,
    vagas: 0,
    ativo: false
  },
    {
    destino: "Maceió - AL",
    dataSaida: "2027-06-08",
    dias: 6,
    preco: 2199.90,
    vagas: 18,
    descricao: "Viagem para conhecer as praias paradisíacas e piscinas naturais de Maceió.",
    ativo: true
  },
  {
    destino: "Salvador - BA",
    dataSaida: "2027-06-20",
    dias: 4,
    preco: 1499.90,
    vagas: 22,
    descricao: "Passeio pelo Pelourinho, praias e principais pontos históricos de Salvador.",
    ativo: true
  },
  {
    destino: "Florianópolis - SC",
    dataSaida: "2027-07-05",
    dias: 5,
    preco: 1899.90,
    vagas: 16,
    descricao: "Pacote de viagem para aproveitar as praias e a gastronomia de Florianópolis.",
    ativo: true
  },
  {
    destino: "Bonito - MS",
    dataSaida: "2027-07-18",
    dias: 6,
    preco: 2899.90,
    vagas: 10,
    descricao: "Experiência de ecoturismo com trilhas, cachoeiras e flutuação em rios cristalinos.",
    ativo: true
  },
  {
    destino: "Búzios - RJ",
    dataSaida: "2027-08-02",
    dias: 4,
    preco: 1399.90,
    vagas: 20,
    ativo: true
  },
  {
    destino: "Manaus - AM",
    dataSaida: "2027-08-15",
    dias: 7,
    preco: 3299.90,
    vagas: 12,
    descricao: "Expedição pela Amazônia com passeios de barco e contato com a natureza.",
    ativo: true
  },
  {
    destino: "Curitiba - PR",
    dataSaida: "2027-09-10",
    dias: 3,
    preco: 899.90,
    vagas: 30,
    descricao: "Roteiro cultural para conhecer parques, museus e atrações de Curitiba.",
    ativo: true
  },
  {
    destino: "Lençóis Maranhenses - MA",
    dataSaida: "2027-09-22",
    dias: 6,
    preco: 2799.90,
    vagas: 8,
    descricao: "Passeio pelas dunas e lagoas naturais de um dos destinos mais impressionantes do Brasil.",
    ativo: true
  },
  {
    destino: "São Paulo - SP",
    dataSaida: "2027-10-05",
    dias: 4,
    preco: 1199.90,
    vagas: 0,
    descricao: "Viagem cultural com visitas a museus, parques e centros gastronômicos.",
    ativo: false
  },
  {
    destino: "Jericoacoara - CE",
    dataSaida: "2027-10-20",
    dias: 7,
    preco: 3499.90,
    vagas: 14,
    descricao: "Pacote de férias com passeios de buggy, lagoas e praias paradisíacas.",
    ativo: true
  }
];


async function semear():Promise<void> {
    await prisma.pacote.deleteMany();
    await prisma.pacote.createMany({data: pacotes});
    console.log(`${pacotes.length} pacotes cadastrados`)
}

semear()
.catch((erro) => {
    console.error(erro);
    process.exitCode = 1; // 1 significa que ocorreu algum erro
})
.finally(()=> prisma.$disconnect);