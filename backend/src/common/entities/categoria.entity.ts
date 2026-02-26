import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Proveedor } from '../../proveedores/entities/proveedor.entity';

@Entity('Categoria')
export class Categoria {
  @PrimaryGeneratedColumn({ name: 'id_categoria' })
  idCategoria: number;

  @Column({ name: 'nombre_categoria', type: 'varchar', length: 100 })
  nombreCategoria: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  descripcion: string;

  @OneToMany(() => Proveedor, (proveedor) => proveedor.categoria)
  proveedores: Proveedor[];
}
