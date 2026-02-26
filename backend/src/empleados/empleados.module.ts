import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpleadosController } from './empleados.controller';
import { EmpleadosService } from './empleados.service';
import { Trabajador } from './entities/trabajador.entity';
import { Contacto } from '../common/entities/contacto.entity';
import { TipoContacto } from '../common/entities/tipo-contacto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Trabajador, Contacto, TipoContacto])],
  controllers: [EmpleadosController],
  providers: [EmpleadosService],
  exports: [EmpleadosService],
})
export class EmpleadosModule {}
