import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesController } from './clientes.controller';
import { ClientesService } from './clientes.service';
import { Cliente } from './entities/cliente.entity';
import { TipoCliente } from '../common/entities/tipo-cliente.entity';
import { Contacto } from '../common/entities/contacto.entity';
import { TipoContacto } from '../common/entities/tipo-contacto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cliente, TipoCliente, Contacto, TipoContacto])],
  controllers: [ClientesController],
  providers: [ClientesService],
  exports: [ClientesService],
})
export class ClientesModule {}
