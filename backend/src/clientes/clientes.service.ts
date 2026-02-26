import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { TipoCliente } from '../common/entities/tipo-cliente.entity';
import { Contacto } from '../common/entities/contacto.entity';
import { TipoContacto } from '../common/entities/tipo-contacto.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private clienteRepository: Repository<Cliente>,
    @InjectRepository(TipoCliente)
    private tipoClienteRepository: Repository<TipoCliente>,
    @InjectRepository(Contacto)
    private contactoRepository: Repository<Contacto>,
    @InjectRepository(TipoContacto)
    private tipoContactoRepository: Repository<TipoContacto>,
    private dataSource: DataSource,
  ) {}

  findAll() {
    return this.clienteRepository.find({
      relations: ['tipoCliente', 'contactos', 'contactos.tipoContacto'],
    });
  }

  getTiposCliente() {
    return this.tipoClienteRepository.find();
  }

  getTiposContacto() {
    return this.tipoContactoRepository.find();
  }

  async create(createClienteDto: CreateClienteDto): Promise<{ message: string; cliente: Cliente }> {
    const existingCliente = await this.clienteRepository.findOne({
      where: { documentoIdentificacion: createClienteDto.documentoIdentificacion },
    });

    if (existingCliente) {
      throw new ConflictException('Ya existe un cliente registrado con este documento.');
    }

    const tipoCliente = await this.tipoClienteRepository.findOne({
      where: { descripcion: createClienteDto.tipo },
    });

    if (!tipoCliente) {
      throw new BadRequestException(`El tipo de cliente '${createClienteDto.tipo}' no existe en el sistema.`);
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const cliente = this.clienteRepository.create({
        nombreRazonSocial: createClienteDto.nombreRazonSocial,
        documentoIdentificacion: createClienteDto.documentoIdentificacion,
        fechaNacimiento: createClienteDto.fechaNacimiento ? new Date(createClienteDto.fechaNacimiento) : null,
        idTipoCliente: tipoCliente.idTipoCliente,
        estaActivo: createClienteDto.estaActivo ?? true,
        usuarioCreacion: 'SYSTEM',
      });

      const savedCliente = await queryRunner.manager.save(cliente);

      if (createClienteDto.contactos && createClienteDto.contactos.length > 0) {
        const contactos = createClienteDto.contactos.map((contactoDto) =>
          this.contactoRepository.create({
            tipoContactoId: contactoDto.tipoContactoId,
            descripcion: contactoDto.descripcion,
            idCliente: savedCliente.idCliente,
            usuarioCreacion: 'SYSTEM',
          }),
        );

        await queryRunner.manager.save(contactos);
      }

      await queryRunner.commitTransaction();

      const clienteConRelaciones = await this.clienteRepository.findOne({
        where: { idCliente: savedCliente.idCliente },
        relations: ['tipoCliente', 'contactos', 'contactos.tipoContacto'],
      });

      return {
        message: `Cliente ${savedCliente.nombreRazonSocial} registrado exitosamente.`,
        cliente: clienteConRelaciones,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
