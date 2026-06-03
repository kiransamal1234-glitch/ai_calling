import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Analytics } from '../../entities/analytics.entity';
import { Agent } from '../../entities/agent.entity';
import { Lead } from '../../entities/lead.entity';
import { Ticket } from '../../entities/ticket.entity';
import { LinkClick } from '../../entities/link-click.entity';
import { Organization } from '../../entities/organization.entity';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';

@Module({
  imports: [TypeOrmModule.forFeature([Analytics, Agent, Lead, Ticket, LinkClick, Organization])],
  providers: [AnalyticsService],
  controllers: [AnalyticsController],
})
export class AnalyticsModule {}
