import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  findAll() {
    return this.clientesService.findAll();
  }

  @Get('tipos-cliente')
  getTiposCliente() {
    return this.clientesService.getTiposCliente();
  }

  @Get('tipos-contacto')
  getTiposContacto() {
    return this.clientesService.getTiposContacto();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createClienteDto: CreateClienteDto) {
    return this.clientesService.create(createClienteDto);
  }
}
