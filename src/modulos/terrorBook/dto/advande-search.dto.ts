import { IsNumber, IsOptional, IsString } from 'class-validator';

export class AdvancedSearchDto {
  // Búsqueda por texto
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  author?: string;

  // Filtros de taxonomía (Reemplaza a team, category y universe)
  @IsString()
  @IsOptional()
  subgenre?: string; // Ej: Gótico, Sobrenatural, Slasher, etc.

  @IsString()
  @IsOptional()
  readStatus?: string; // Ej: Leído, Leyendo, Pendiente (Reemplaza a status)

  // Filtro de rango/rango mínimo (Reemplaza a strength)
  @IsNumber()
  @IsOptional()
  terror?: number; // Para conectar con tu slider de "Nivel mínimo de terror"
}