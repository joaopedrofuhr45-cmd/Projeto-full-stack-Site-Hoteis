import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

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
        titulo: 'Explore destinos memoraveis',
        descricao: 'Ofertas selecionadas para transformar sua proxima viagem em uma experiencia simples de planejar.',
        imagem: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        linkDestino: 'https://example.com/destinos',
        ativo: true,
        tipo: 'hero',
      },
      {
        titulo: 'Praias para descansar',
        descricao: 'Hospedagens proximas ao mar, com opcoes para todos os estilos de viagem.',
        imagem: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        linkDestino: 'https://example.com/praias',
        ativo: true,
        tipo: 'carousel',
      },
      {
        titulo: 'Cidades para descobrir',
        descricao: 'Roteiros urbanos com bons hoteis, passagens em promocao e experiencias culturais.',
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
        descricao: 'Suites confortaveis, vista para o oceano e cafe da manha incluso.',
        preco: 420,
        estrelas: 5,
        imagem: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        localizacao: 'Florianopolis, SC',
        destaque: true,
      },
      {
        nome: 'Estacao Central Hotel',
        descricao: 'Localizacao estrategica para conhecer restaurantes, museus e centros culturais.',
        preco: 260,
        estrelas: 4,
        imagem: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
        localizacao: 'Curitiba, PR',
        destaque: true,
      },
      {
        nome: 'Refugio Serra Azul',
        descricao: 'Hospedagem tranquila, lareira no lounge e trilhas proximas.',
        preco: 310,
        estrelas: 4,
        imagem: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80',
        localizacao: 'Gramado, RS',
        destaque: false,
      },
    ],
  });

  await prisma.passagem.createMany({
    data: [
      {
        origem: 'Sao Paulo',
        destino: 'Recife',
        preco: 780,
        desconto: 35,
        imagem: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80',
        dataPartida: new Date('2026-08-12T10:30:00.000Z'),
        companhia: 'Azul',
      },
      {
        origem: 'Rio de Janeiro',
        destino: 'Salvador',
        preco: 690,
        desconto: 28,
        imagem: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=1200&q=80',
        dataPartida: new Date('2026-09-03T14:45:00.000Z'),
        companhia: 'Gol',
      },
      {
        origem: 'Brasilia',
        destino: 'Fortaleza',
        preco: 840,
        desconto: 42,
        imagem: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
        dataPartida: new Date('2026-10-18T08:00:00.000Z'),
        companhia: 'Latam',
      },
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
