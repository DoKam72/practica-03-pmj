import { Controller, Get, Post, Body, Patch, Param, Delete,
  Request, UseGuards
 } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from './auth.guard';
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { User } from './entities/user.entity';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}

  @ApiBody({ type: CreateUserDto })
  @ApiCreatedResponse({type:User, description:'Cuando el registro es exitoso'})
  @ApiBadRequestResponse({description:'Cuando falta enviar un campo / email no valido / clave con menos de 8 cracteres'})
  @ApiConflictResponse({description:'Cuando el email ya existe en la base de datos'})
  @Post('/register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }

  @ApiBody({ type: LoginUserDto })
  @ApiCreatedResponse({description:'Acceso correcto', schema:{
    example:{
      access_token:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6IlBlZHJvIE1hcnRpbnplIiwiaWF0IjoxNjg4ODQyMDYxfQ.7n8sHj3l2eLh8qjKkKqjN9a2b1n7u9sXoVh3z5iXo'
    }
  }})
  @ApiNotFoundResponse({description:'Cuando el email no existe en la base de datos'})
  @ApiUnauthorizedResponse({description:'Cuando la contraseña es incorrecta'})
  @Post('/login')
  login(@Body() loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto);
  }

  @ApiBearerAuth()
  
  @UseGuards(AuthGuard)
  @Get('/profile')
  profile(@Request() req) {
     return "Perfil protegido con JWT de: "+req.user.name;
  }

}