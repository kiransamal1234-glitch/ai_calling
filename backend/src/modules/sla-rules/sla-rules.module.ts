import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SLARule } from '../../entities/sla-rule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SLARule])],
  providers: [],
  controllers: [],
})
export class SLARulesModule {}
