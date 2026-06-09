# ⚙️ Configuração do Swagger no NestJS

## 1. Instalar dependências

```bash
cd backend
npm install @nestjs/swagger swagger-ui-express
```

---

## 2. Configurar no `main.ts`

Substitua (ou atualize) o seu `backend/src/main.ts`:

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validação global de DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // CORS (ajuste a origem conforme necessário)
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  });

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('API - Sistema de Gestão de Hotéis')
    .setDescription('Documentação completa da API REST do sistema de hotéis')
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'access-token',
    )
    .addTag('hoteis', 'Gerenciamento de hotéis')
    .addTag('quartos', 'Gerenciamento de quartos')
    .addTag('reservas', 'Gerenciamento de reservas')
    .addTag('hospedes', 'Gerenciamento de hóspedes')
    .addTag('auth', 'Autenticação')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // mantém o token ao recarregar
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Aplicação rodando em: http://localhost:${port}`);
  console.log(`📖 Swagger disponível em: http://localhost:${port}/api/docs`);
}

bootstrap();
```

---

## 3. Decorar seus Controllers e DTOs

### Exemplo de Controller

```typescript
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('hoteis')
@ApiBearerAuth('access-token')
@Controller('hoteis')
export class HoteisController {

  @Get()
  @ApiOperation({ summary: 'Listar todos os hotéis' })
  @ApiResponse({ status: 200, description: 'Lista de hotéis retornada com sucesso.' })
  findAll() { /* ... */ }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar hotel por ID' })
  @ApiResponse({ status: 200, description: 'Hotel encontrado.' })
  @ApiResponse({ status: 404, description: 'Hotel não encontrado.' })
  findOne(@Param('id') id: string) { /* ... */ }

  @Post()
  @ApiOperation({ summary: 'Criar novo hotel' })
  @ApiResponse({ status: 201, description: 'Hotel criado com sucesso.' })
  create(@Body() createHotelDto: CreateHotelDto) { /* ... */ }
}
```

### Exemplo de DTO

```typescript
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsInt, Min } from 'class-validator';

export class CreateHotelDto {
  @ApiProperty({ example: 'Hotel Maravilha', description: 'Nome do hotel' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'São Paulo, SP', description: 'Localização do hotel' })
  @IsString()
  @IsNotEmpty()
  localizacao: string;

  @ApiPropertyOptional({ example: 5, description: 'Categoria em estrelas (1-5)' })
  @IsOptional()
  @IsInt()
  @Min(1)
  estrelas?: number;
}
```

---

## 4. Acessar a documentação

Com o backend rodando:

```
http://localhost:3000/api/docs
```

> No Render, a URL será: `https://seu-app.onrender.com/api/docs`
