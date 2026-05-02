import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger/dist/swagger-module';
import { DocumentBuilder } from '@nestjs/swagger/dist/document-builder';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe(
    {
      whitelist:true,
      forbidNonWhitelisted:true
    }
  ));

   const config = new DocumentBuilder()
    .setTitle('SAES')
    .setDescription('API publica del sistema de control escolar')
    .setVersion('1.0')
    .addBearerAuth()
    .addServer('http://localhost:3000', 'Servidor local')
    .addServer('https://practica-03-pmj.onrender.com', 'Servidor en Render')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();