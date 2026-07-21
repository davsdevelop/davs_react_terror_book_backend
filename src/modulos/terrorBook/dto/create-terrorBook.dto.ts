import { IsNotEmpty, IsString, IsArray, IsNumber } from 'class-validator';

export class CreateTerrorBookDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  slug!: string;

  @IsNotEmpty()
  @IsString()
  author!: string;

  @IsArray()
  @IsString({ each: true })
  themes!: string[];

  @IsNotEmpty()
  @IsString()
  description!: string;

  @IsNumber()
  terror!: number;

  @IsNumber()
  atmosphere!: number;

  @IsNumber()
  gore!: number;

  @IsNumber()
  suspense!: number;

  @IsNotEmpty()
  @IsString()
  subgenre!: string;

  @IsNotEmpty()
  @IsString()
  image!: string;

  @IsNotEmpty()
  @IsString()
  publicationYear!: string;

  @IsNotEmpty()
  @IsString()
  readStatus!: string;

  @IsNumber()
  rating!: number;
}