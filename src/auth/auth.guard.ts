import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';
import { Observable } from 'rxjs';
import { Request } from 'express';


@Injectable()
export class AuthGuard implements CanActivate {


  constructor(private jwtService: JwtService) {
      
    }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean>{

    // Aquí puedes implementar la lógica para verificar el token JWT
    const request = context.switchToHttp().getRequest();
    // Obtener el token
    const token = this.extractTokenFromHeader(request);
    // Que se esta enviando un token
    if (!token) {
        throw new UnauthorizedException('No token provided');
    }
    
    //Verificar si el token es válido
    try {
      const payload = await this.jwtService.verifyAsync(token); // agregar a la solicitud el usuario que verificamos
      request['user'] = payload; // Almacenar el payload en la solicitud para usarlo en los controladores
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
    return true;
  }

  //verificar si la solicitud tiene un token JWT válido
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
}
}