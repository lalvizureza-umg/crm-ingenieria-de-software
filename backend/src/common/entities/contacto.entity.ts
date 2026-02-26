import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { TipoContacto } from './tipo-contacto.entity';
import { Cliente } from '../../clientes/entities/cliente.entity';
import { Proveedor } from '../../proveedores/entities/proveedor.entity';
import { Trabajador } from '../../empleados/entities/trabajador.entity';

@Entity('Contacto')
export class Contacto {
  @PrimaryGeneratedColumn({ name: 'id_contacto' })
  idContacto: number;

  @Column({ name: 'tipo_contacto' })
  tipoContactoId: number;

  @ManyToOne(() => TipoContacto, (tipo) => tipo.contactos)
  @JoinColumn({ name: 'tipo_contacto' })
  tipoContacto: TipoContacto;

  @Column({ type: 'varchar', length: 200 })
  descripcion: string;

  @Column({ name: 'id_cliente', nullable: true })
  idCliente: number;

  @ManyToOne(() => Cliente, (cliente) => cliente.contactos)
  @JoinColumn({ name: 'id_cliente' })
  cliente: Cliente;

  @Column({ name: 'id_proveedor', nullable: true })
  idProveedor: number;

  @ManyToOne(() => Proveedor, (proveedor) => proveedor.contactos)
  @JoinColumn({ name: 'id_proveedor' })
  proveedor: Proveedor;

  @Column({ name: 'id_trabajador', nullable: true })
  idTrabajador: number;

  @ManyToOne(() => Trabajador, (trabajador) => trabajador.contactos)
  @JoinColumn({ name: 'id_trabajador' })
  trabajador: Trabajador;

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
