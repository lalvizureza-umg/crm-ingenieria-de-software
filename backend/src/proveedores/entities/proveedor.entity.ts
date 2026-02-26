import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Categoria } from '../../common/entities/categoria.entity';
import { Contacto } from '../../common/entities/contacto.entity';
import { CompraProveedor } from './compra-proveedor.entity';

@Entity('Proveedores')
export class Proveedor {
  @PrimaryGeneratedColumn({ name: 'id_proveedor' })
  idProveedor: number;

  @Column({ name: 'nombre_empresa', type: 'varchar', length: 150 })
  nombreEmpresa: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  nit: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  direccion: string;

  @Column({ type: 'varchar', length: 20, default: 'Activo' })
  estado: string;

  @Column({ name: 'id_categoria', nullable: true })
  idCategoria: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.proveedores)
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @Column({ name: 'usuario_creacion', type: 'varchar', length: 100 })
  usuarioCreacion: string;

  @Column({ name: 'fecha_creacion', type: 'datetime', default: () => 'GETDATE()' })
  fechaCreacion: Date;

  @Column({ name: 'usuario_actualizacion', type: 'varchar', length: 100, nullable: true })
  usuarioActualizacion: string;

  @Column({ name: 'fecha_modificacion', type: 'datetime', nullable: true })
  fechaModificacion: Date;

  @Column({ name: 'esta_activo', type: 'bit', default: true })
  estaActivo: boolean;

  @OneToMany(() => Contacto, (contacto) => contacto.proveedor)
  contactos: Contacto[];

  @OneToMany(() => CompraProveedor, (compra) => compra.proveedor)
  compras: CompraProveedor[];
}
