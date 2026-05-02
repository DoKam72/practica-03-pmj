import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login-user.dto';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';

@Injectable()
export class AuthService {

  //para usar registrar en la base de datos
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService
  ){}
  async create(createUserDto: CreateUserDto) {
    const numRound=10;
    const {email, password} = createUserDto;
//1. verificamos que no exista un usuario con el mismo email
const emailExist = await this.userRepository.findOneBy({email});
if(emailExist){
  const error = {
    statusCode:409,
    message:'email already exist',
    error:'Conflict'
  }
  throw new ConflictException(error);
}
//2. hasheamos la contraseña
const hashPassword = await bcrypt.hash(password, numRound);
createUserDto.password = hashPassword;
//3. guardamos el usuario en la base de datos

    return this.userRepository.save(createUserDto);
  }

  async login(loginUserDto: LoginUserDto) {
    const {email, password} = loginUserDto;
    //1. verificamos que el email exista
    const emailExist = await this.userRepository.findOneBy({email});
    if(!emailExist){
      const error = {
        statusCode:404,
        message:'email not found',
        error:'Not Found'
      }
      throw new NotFoundException(error);
    }
    //2. verificamos que la contraseña sea correcta
    const matchPassword = await bcrypt.compare(password, emailExist.password);
    if(!matchPassword){
      const error = {
        statusCode:401,
        message:'Contraseña incorrecta',
        error:'Unauthorized'
      }
      throw new UnauthorizedException(error);
    }

    //3. generamos un token JWT
    // el token de la credencial
    // Datos significativos
    //Sub sujeto
    const payload = {
      sub: emailExist.id,
      name: emailExist.name,
      email: emailExist.email
    }
    const token = await this.jwtService.signAsync(payload);
    return { token };
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}