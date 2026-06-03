import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Disposition } from '../../entities/disposition.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Disposition])],
  providers: [],
  controllers: [],
})
export class DispositionsModule {}
