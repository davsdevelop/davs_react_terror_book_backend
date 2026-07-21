import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { TerrorBookService } from './terrorBook.service';
import { CreateTerrorBookDto } from './dto/create-terrorBook.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { AdvancedSearchDto } from './dto/advande-search.dto';
import { Book } from 'src/data/biblioteca_terror';
import { UpdateTerrorBookDto } from './dto/update-terrorBook.dto';



@Controller('terrorBook')
export class TerrorBookController {
  constructor(private readonly terrorBookService: TerrorBookService) {}


  // CREAR TERROR-BOOK
  @Post()
  create(@Body() createTerrorBookDto: CreateTerrorBookDto) {
    return this.terrorBookService.create(createTerrorBookDto);
  }

  // BUSCAR TODOS TERROR-BOOK
  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.terrorBookService.findAll(paginationDto);
  }

  @Get('/summary')
  getDashboardData() {
    return this.terrorBookService.getBooksSummary();
  }

  @Get('/search')
  findByAdvancedSearch(
    @Query() advancedSearchDto: AdvancedSearchDto = {},
  ): Book[] {
    return this.terrorBookService.findByAdvancedSearch(advancedSearchDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.terrorBookService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHeroDto: UpdateTerrorBookDto) {
    return this.terrorBookService.update(id, updateHeroDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.terrorBookService.remove(id);
  }
}
