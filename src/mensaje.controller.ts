import { Controller, Get, Param, UseGuards, Post, Body, Patch, Delete } from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { AuthGuard } from "./auth/auth.guard";
import { CreateMensajeDto } from "./auth/dto/create-mensaje.dto";
import { UpdateMensajeDto } from "./auth/dto/update-mensaje.dto";
import { MensajeService } from "./mensaje.service";

@ApiTags('mensaje')
@ApiBearerAuth()
@Controller('mensaje')
export class MensajeController {

  constructor(private readonly mensajeService: MensajeService) {}

  @Get()
  findAll() {
    return this.mensajeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mensajeService.findOne(+id);
  }

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() dto: CreateMensajeDto) {
    return this.mensajeService.create(dto);
  }

  @UseGuards(AuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMensajeDto) {
    return this.mensajeService.update(+id, dto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mensajeService.remove(+id);
  }
}