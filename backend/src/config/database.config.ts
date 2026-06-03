import { Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Organization } from '../entities/organization.entity';
import { Agent } from '../entities/agent.entity';
import { Lead } from '../entities/lead.entity';
import { Ticket } from '../entities/ticket.entity';
import { CallRecording } from '../entities/call-recording.entity';
import { Disposition } from '../entities/disposition.entity';
import { AIPrompt } from '../entities/ai-prompt.entity';
import { EmailTemplate } from '../entities/email-template.entity';
import { Provider } from '../entities/provider.entity';
import { Subscription } from '../entities/subscription.entity';
import { AuditLog } from '../entities/audit-log.entity';
import { CallbackRule } from '../entities/callback-rule.entity';
import { SLARule } from '../entities/sla-rule.entity';
import { Analytics } from '../entities/analytics.entity';
import { Campaign } from '../entities/campaign.entity';
import { SmartLink } from '../entities/smart-link.entity';
import { LinkClick } from '../entities/link-click.entity';
import { VisitorSession } from '../entities/visitor-session.entity';
import { PageView } from '../entities/page-view.entity';
import { LeadAttribution } from '../entities/lead-attribution.entity';
import { RetargetingPixel } from '../entities/retargeting-pixel.entity';
import { QRCode } from '../entities/qr-code.entity';
import { ABTest } from '../entities/ab-test.entity';

@Injectable()
export class DatabaseConfigService {
  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'call_center_saas',
      entities: [
        User,
        Organization,
        Agent,
        Lead,
        Ticket,
        CallRecording,
        Disposition,
        AIPrompt,
        EmailTemplate,
        Provider,
        Subscription,
        AuditLog,
        CallbackRule,
        SLARule,
        Analytics,
        Campaign,
        SmartLink,
        LinkClick,
        VisitorSession,
        PageView,
        LeadAttribution,
        RetargetingPixel,
        QRCode,
        ABTest,
      ],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV !== 'production',
      dropSchema: false,
    };
  }
}
