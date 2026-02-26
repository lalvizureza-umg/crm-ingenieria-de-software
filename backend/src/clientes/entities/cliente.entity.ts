import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { TipoCliente } from '../../common/entities/tipo-cliente.entity';
import { Contacto } from '../../common/entities/contacto.entity';

@Entity('Cliente')
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'id_cliente' })
  idCliente: number;

  @Column({ name: 'nombre_razon_social', type: 'varchar', length: 200 })
  nombreRazonSocial: string;

  @Column({ name: 'documento_identificacion', type: 'varchar', length: 50, unique: true })
  documentoIdentificacion: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  nombres: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  apellidos: string;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: Date;

  @Column({ name: 'id_tipo_cliente' })
  idTipoCliente: number;

  @ManyToOne(() => TipoCliente, (tipoCliente) => tipoCliente.clientes)
  @JoinColumn({ name: 'id_tipo_cliente' })
  tipoCliente: TipoCliente;

  @Column({ name: 'envio_emails', type: 'bit', default: false })
  envioEmails: boolean;

  @Column({ name: 'envio_sms', type: 'bit', default: false })
  envioSms: boolean;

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

  @OneToMany(() => Contacto, (contacto) => contacto.cliente)
  contactos: Contacto[];
}
