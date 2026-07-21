import { Module } from '@nestjs/common';
import { TerrorBookService } from './terrorBook.service';
import { TerrorBookController } from './terrorBook.controller';

@Module({
  controllers: [TerrorBookController],
  providers: [TerrorBookService],
})
export class TerrorBookModule {}
