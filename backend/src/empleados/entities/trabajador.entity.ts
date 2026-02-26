import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Contacto } from '../../common/entities/contacto.entity';

@Entity('Trabajadores')
export class Trabajador {
  @PrimaryGeneratedColumn({ name: 'id_trabajador' })
  idTrabajador: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  usuario: string;

  @Column({ type: 'varchar', length: 200 })
  nombre: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  dpi: string;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: Date;

  @Column({ type: 'varchar', length: 150, nullable: true })
  cargo: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  dependencia: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  sucursal: string;

  @Column({ name: 'esta_activo', type: 'bit', default: true })
  estaActivo: boolean;

  @Column({ name: 'fecha_creacion', type: 'datetime', default: () => 'GETDATE()' })
  fechaCreacion: Date;

  @OneToMany(() => Contacto, (contacto) => contacto.trabajador)
  contactos: Contacto[];
}
