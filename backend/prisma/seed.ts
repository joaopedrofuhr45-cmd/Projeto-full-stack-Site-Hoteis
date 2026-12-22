import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

// Datas relativas a hoje: os voos de exemplo nunca ficam no passado.
function daquiA(dias: number, horaUtc: number): Date {
  const data = new Date();
  data.setUTCDate(data.getUTCDate() + dias);
  data.setUTCHours(horaUtc, 0, 0, 0);
  return data;
}

const foto = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

async function main() {
  await prisma.banner.deleteMany();
  await prisma.hotel.deleteMany();
  await prisma.passagem.deleteMany();
  await prisma.usuario.deleteMany();

  await prisma.usuario.create({
    data: {
      nome: 'Usuario Demo',
      email: 'demo@email.com',
      senha: await hash('123456', 10),
    },
  });

  await prisma.banner.createMany({
    data: [
      {
        titulo: 'Explore destinos memoráveis',
        descricao: 'Ofertas selecionadas para transformar sua próxima viagem em uma experiência simples de planejar.',
        imagem: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        linkDestino: 'https://example.com/destinos',
        ativo: true,
        tipo: 'hero',
      },
      {
        titulo: 'Praias para descansar',
        descricao: 'Hospedagens próximas ao mar, com opções para todos os estilos de viagem.',
        imagem: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        linkDestino: 'https://example.com/praias',
        ativo: true,
        tipo: 'carousel',
      },
      {
        titulo: 'Cidades para descobrir',
        descricao: 'Roteiros urbanos com bons hotéis, passagens em promoção e experiências culturais.',
        imagem: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
        linkDestino: 'https://example.com/cidades',
        ativo: true,
        tipo: 'carousel',
      },
    ],
  });

  await prisma.hotel.createMany({
    data: [
      {
        nome: 'Hotel Aurora Mar',
        descricao: 'Suítes confortáveis com vista para o oceano e café da manhã incluso.',
        preco: 420,
        estrelas: 5,
        imagem: foto('photo-1566073771259-6a8506099945'),
        cidade: 'Florianópolis',
        localizacao: 'Florianópolis, SC',
        destaque: true,
        comodidades: ['Café da manhã', 'Piscina', 'Wi-Fi', 'Vista para o mar', 'Spa'],
        latitude: -27.5954,
        longitude: -48.548,
      },
      {
        nome: 'Estação Central Hotel',
        descricao: 'Localização estratégica para conhecer restaurantes, museus e centros culturais.',
        preco: 260,
        estrelas: 4,
        imagem: foto('photo-1551882547-ff40c63fe5fa'),
        cidade: 'Curitiba',
        localizacao: 'Curitiba, PR',
        destaque: true,
        comodidades: ['Café da manhã', 'Wi-Fi', 'Academia', 'Estacionamento'],
        latitude: -25.4284,
        longitude: -49.2733,
      },
      {
        nome: 'Refúgio Serra Azul',
        descricao: 'Hospedagem tranquila, lareira no lounge e trilhas por perto.',
        preco: 310,
        estrelas: 4,
        imagem: foto('photo-1445019980597-93fa8acb246c'),
        cidade: 'Gramado',
        localizacao: 'Gramado, RS',
        destaque: false,
        comodidades: ['Lareira', 'Trilhas', 'Wi-Fi', 'Aceita pets'],
        latitude: -29.3746,
        longitude: -50.8764,
      },
      {
        nome: 'Marés do Recife',
        descricao: 'A poucos passos da praia de Boa Viagem, com piscina na cobertura.',
        preco: 340,
        estrelas: 4,
        imagem: foto('photo-1559827260-dc66d52bef19'),
        cidade: 'Recife',
        localizacao: 'Recife, PE',
        destaque: true,
        comodidades: ['Piscina', 'Café da manhã', 'Wi-Fi', 'Bar'],
        latitude: -8.1208,
        longitude: -34.9009,
      },
      {
        nome: 'Pousada Farol da Barra',
        descricao: 'Pousada acolhedora perto do farol, ótima para ver o pôr do sol.',
        preco: 230,
        estrelas: 3,
        imagem: foto('photo-1519046904884-53103b34b206'),
        cidade: 'Salvador',
        localizacao: 'Salvador, BA',
        destaque: false,
        comodidades: ['Café da manhã', 'Wi-Fi', 'Ar-condicionado'],
        latitude: -13.0104,
        longitude: -38.533,
      },
      {
        nome: 'Dunas Fortaleza Resort',
        descricao: 'Resort pé na areia, com lazer para a família toda.',
        preco: 520,
        estrelas: 5,
        imagem: foto('photo-1516306580123-e6e52b1b7b5f'),
        cidade: 'Fortaleza',
        localizacao: 'Fortaleza, CE',
        destaque: true,
        comodidades: ['All inclusive', 'Piscina', 'Kids club', 'Spa', 'Wi-Fi'],
        latitude: -3.7227,
        longitude: -38.4891,
      },
    ],
  });

  await prisma.passagem.createMany({
    data: [
      { origem: 'São Paulo', destino: 'Recife', preco: 780, desconto: 35, imagem: foto('photo-1559827260-dc66d52bef19'), dataPartida: daquiA(20, 13), companhia: 'Azul', duracaoMinutos: 190 },
      { origem: 'Rio de Janeiro', destino: 'Salvador', preco: 690, desconto: 28, imagem: foto('photo-1516306580123-e6e52b1b7b5f'), dataPartida: daquiA(34, 17), companhia: 'Gol', duracaoMinutos: 130 },
      { origem: 'Brasília', destino: 'Fortaleza', preco: 840, desconto: 42, imagem: foto('photo-1519046904884-53103b34b206'), dataPartida: daquiA(48, 11), companhia: 'Latam', duracaoMinutos: 165 },
      { origem: 'São Paulo', destino: 'Florianópolis', preco: 420, desconto: 18, imagem: foto('photo-1566073771259-6a8506099945'), dataPartida: daquiA(12, 10), companhia: 'Gol', duracaoMinutos: 70 },
      { origem: 'São Paulo', destino: 'Curitiba', preco: 290, desconto: 10, imagem: foto('photo-1551882547-ff40c63fe5fa'), dataPartida: daquiA(9, 9), companhia: 'Azul', duracaoMinutos: 60 },
      { origem: 'Curitiba', destino: 'Salvador', preco: 910, desconto: 22, imagem: foto('photo-1516306580123-e6e52b1b7b5f'), dataPartida: daquiA(60, 8), companhia: 'Latam', duracaoMinutos: 200 },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async error => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
