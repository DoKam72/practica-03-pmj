import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Mensaje } from "./auth/entities/mensaje.entity";
import { MensajeController } from "./mensaje.controller";
import { MensajeService } from "./mensaje.service";

@Module({
  imports: [TypeOrmModule.forFeature([Mensaje])],
  controllers: [MensajeController],
  providers: [MensajeService],
})
export class MensajeModule {}