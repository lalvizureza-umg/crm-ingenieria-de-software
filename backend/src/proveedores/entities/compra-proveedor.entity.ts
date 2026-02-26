import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Proveedor } from './proveedor.entity';

@Entity('CompraProveedor')
export class CompraProveedor {
  @PrimaryGeneratedColumn({ name: 'id_compra' })
  idCompra: number;

  @Column({ name: 'id_proveedor' })
  idProveedor: number;

  @ManyToOne(() => Proveedor, (proveedor) => proveedor.compras)
  @JoinColumn({ name: 'id_proveedor' })
  proveedor: Proveedor;

  @Column({ name: 'fecha_compra', type: 'date' })
  fechaCompra: Date;

  @Column({ name: 'monto_total', type: 'decimal', precision: 18, scale: 2 })
  montoTotal: number;

  @Column({ name: 'estado_compra', type: 'varchar', length: 20 })
  estadoCompra: string;

  @Column({ name: 'usuario_creacion', type: 'varchar', length: 100 })
  usuarioCreacion: string;

  @Column({ name: 'fecha_creacion', type: 'datetime', default: () => 'GETDATE()' })
  fechaCreacion: Date;

  @Column({ name: 'usuario_actualizacion', type: 'varchar', length: 100, nullable: true })
  usuarioActualizacion: string;

  @Column({ name: 'fecha_actualizacion', type: 'datetime', nullable: true })
  fechaActualizacion: Date;

  @Column({ name: 'esta_activo', type: 'bit', default: true })
  estaActivo: boolean;
}
