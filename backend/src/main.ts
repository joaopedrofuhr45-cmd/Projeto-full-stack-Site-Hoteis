import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { AppExceptionFilter } from './shared/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  // credentials: true é obrigatório para o navegador aceitar o cookie httpOnly.
  // FRONTEND_URL aceita uma lista separada por vírgula.
  const origens = (process.env.FRONTEND_URL || 'http://localhost:4200')
    .split(',')
    .map(origem => origem.trim());
  app.enableCors({ origin: origens, credentials: true });

  app.useGlobalFilters(new AppExceptionFilter());
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`Servidor rodando na porta ${PORT}`);
}
bootstrap();
