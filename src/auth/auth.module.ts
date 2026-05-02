import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { JwtModule } from '@nestjs/jwt/dist/jwt.module';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: 'mi frase secreta para generar el token',
      signOptions: { expiresIn: '400s' },
    }),
  
  TypeOrmModule.forFeature([User])],
  
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}