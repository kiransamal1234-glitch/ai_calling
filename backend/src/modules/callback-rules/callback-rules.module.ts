import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CallbackRule } from '../../entities/callback-rule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CallbackRule])],
  providers: [],
  controllers: [],
})
export class CallbackRulesModule {}
