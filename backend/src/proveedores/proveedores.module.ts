import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProveedoresController } from './proveedores.controller';
import { ProveedoresService } from './proveedores.service';
import { Proveedor } from './entities/proveedor.entity';
import { CompraProveedor } from './entities/compra-proveedor.entity';
import { Categoria } from '../common/entities/categoria.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Proveedor, CompraProveedor, Categoria])],
  controllers: [ProveedoresController],
  providers: [ProveedoresService],
  exports: [ProveedoresService],
})
export class ProveedoresModule {}
