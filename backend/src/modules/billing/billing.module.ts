import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subscription } from '../../entities/subscription.entity';
import { AppConfigService } from '../../config/app.config';
import { BillingService } from './billing.service';
import { BillingController } from './billing.controller';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([Subscription])],
  providers: [BillingService, AppConfigService],
  controllers: [BillingController],
  exports: [BillingService],
})
export class BillingModule {}
