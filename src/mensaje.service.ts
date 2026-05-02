import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateMensajeDto } from "./auth/dto/create-mensaje.dto";
import { UpdateMensajeDto } from "./auth/dto/update-mensaje.dto";
import { Mensaje } from "./auth/entities/mensaje.entity";

@Injectable()
export class MensajeService {

  constructor(
    @InjectRepository(Mensaje)
    private mensajeRepo: Repository<Mensaje>
  ) {}

  create(dto: CreateMensajeDto) {
    const mensaje = this.mensajeRepo.create(dto);
    return this.mensajeRepo.save(mensaje);
  }

  findAll() {
    return this.mensajeRepo.find();
  }

  findOne(id: number) {
    return this.mensajeRepo.findOneBy({ id });
  }

  async update(id: number, dto: UpdateMensajeDto) {
    await this.mensajeRepo.update(id, dto);
    return this.findOne(id);
  }

  remove(id: number) {
    return this.mensajeRepo.delete(id);
  }
}