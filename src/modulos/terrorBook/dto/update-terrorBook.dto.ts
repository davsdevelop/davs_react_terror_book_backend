import { PartialType } from '@nestjs/mapped-types';
import { CreateTerrorBookDto } from './create-terrorBook.dto';

export class UpdateTerrorBookDto extends PartialType(CreateTerrorBookDto) {}
