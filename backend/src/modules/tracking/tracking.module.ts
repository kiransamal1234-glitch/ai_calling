import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Campaign } from '../../entities/campaign.entity';
import { SmartLink } from '../../entities/smart-link.entity';
import { LinkClick } from '../../entities/link-click.entity';
import { PageView } from '../../entities/page-view.entity';
import { VisitorSession } from '../../entities/visitor-session.entity';
import { LeadAttribution } from '../../entities/lead-attribution.entity';
import { RetargetingPixel } from '../../entities/retargeting-pixel.entity';
import { QRCode } from '../../entities/qr-code.entity';
import { ABTest } from '../../entities/ab-test.entity';
import { Lead } from '../../entities/lead.entity';
import { Organization } from '../../entities/organization.entity';
import { Agent } from '../../entities/agent.entity';
import { Ticket } from '../../entities/ticket.entity';
import { CallRecording } from '../../entities/call-recording.entity';
import { TrackingController } from './tracking.controller';
import { TrackingService } from './tracking.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Campaign,
      SmartLink,
      LinkClick,
      PageView,
      VisitorSession,
      LeadAttribution,
      RetargetingPixel,
      QRCode,
      ABTest,
      Lead,
      Organization,
      Agent,
      Ticket,
      CallRecording,
    ]),
  ],
  controllers: [TrackingController],
  providers: [TrackingService],
  exports: [TrackingService],
})
export class TrackingModule {}
