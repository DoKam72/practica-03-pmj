import { IsString, MinLength, IsOptional } from "class-validator";

export class CreateMensajeDto {

  @IsString()
  @MinLength(3)
  titulo!: string;

  @IsString()
  @MinLength(5)
  contenido!: string;

  @IsOptional()
  @IsString()
  autor?: string;
}