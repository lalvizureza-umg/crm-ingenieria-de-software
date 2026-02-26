import {
  IsNotEmpty,
  IsString,
  IsIn,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
  IsNumber,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum TipoClienteEnum {
  CLIENTE = 'Cliente',
  PROSPECTO = 'Prospecto',
}

export class CreateContactoDto {
  @IsNotEmpty({ message: 'El tipo de contacto es obligatorio' })
  @IsNumber({}, { message: 'El tipo de contacto debe ser un número' })
  tipoContactoId: number;

  @IsNotEmpty({ message: 'La descripción del contacto es obligatoria' })
  @IsString({ message: 'La descripción debe ser texto' })
  descripcion: string;
}

export class CreateClienteDto {
  @IsNotEmpty({ message: 'El Nombre o Razón Social es obligatorio' })
  @IsString({ message: 'El Nombre o Razón Social debe ser texto' })
  nombreRazonSocial: string;

  @IsNotEmpty({ message: 'El Documento de Identificación es obligatorio' })
  @IsString({ message: 'El Documento de Identificación debe ser texto' })
  documentoIdentificacion: string;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha de nacimiento debe ser una fecha válida' })
  fechaNacimiento?: string;

  @IsNotEmpty({ message: 'El Tipo es obligatorio' })
  @IsIn([TipoClienteEnum.CLIENTE, TipoClienteEnum.PROSPECTO], {
    message: 'El Tipo debe ser Cliente o Prospecto',
  })
  tipo: TipoClienteEnum;

  @IsOptional()
  @IsBoolean({ message: 'El Estado debe ser verdadero o falso' })
  estaActivo?: boolean;

  @IsOptional()
  @IsArray({ message: 'Los contactos deben ser un arreglo' })
  @ValidateNested({ each: true })
  @Type(() => CreateContactoDto)
  contactos?: CreateContactoDto[];
}
