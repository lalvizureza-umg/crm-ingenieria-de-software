import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cliente } from '../../clientes/entities/cliente.entity';

@Entity('TipoCliente')
export class TipoCliente {
  @PrimaryGeneratedColumn({ name: 'id_tipo_cliente' })
  idTipoCliente: number;

  @Column({ type: 'varchar', length: 100 })
  descripcion: string;

  @OneToMany(() => Cliente, (cliente) => cliente.tipoCliente)
  clientes: Cliente[];
}
