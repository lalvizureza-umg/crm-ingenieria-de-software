import { Injectable } from '@nestjs/common';

@Injectable()
export class EmpleadosService {
  findAll() {
    return { message: 'Lista de empleados' };
  }
}
