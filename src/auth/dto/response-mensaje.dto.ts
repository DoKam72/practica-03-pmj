export class ResponseMensajeDto {
  id!: number;
  titulo!: string;
  contenido!: string;
  autor?: string;
  activo!: boolean;
  fechaCreacion!: Date;
}