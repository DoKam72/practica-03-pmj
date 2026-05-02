import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MensajeModule } from './mensaje.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'mysql-377eca00-practica3pmj.c.aivencloud.com',
      port: 26261,
      username: 'avnadmin',
      password: 'AVNS_DsKnQAn0m70RHKgNt8K',
      database: 'defaultdb',
      autoLoadEntities: true,
      entities: [],
      synchronize: true,
    }),
    AuthModule,
    MensajeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}