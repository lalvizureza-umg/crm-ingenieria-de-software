import { Injectable } from '@nestjs/common';

@Injectable()
export class ProveedoresService {
  findAll() {
    return { message: 'Lista de proveedores' };
  }
}
