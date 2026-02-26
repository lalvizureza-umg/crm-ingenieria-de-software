import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Contacto } from './contacto.entity';

@Entity('TipoContacto')
export class TipoContacto {
  @PrimaryGeneratedColumn({ name: 'id_tipo_contacto' })
  idTipoContacto: number;

  @Column({ type: 'varchar', length: 100 })
  descripcion: string;

  @OneToMany(() => Contacto, (contacto) => contacto.tipoContacto)
  contactos: Contacto[];
}
