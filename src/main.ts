import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppExceptionFilter } from './shared/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalFilters(new AppExceptionFilter());
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`Servidor rodando na porta ${PORT}`);
}
bootstrap();
