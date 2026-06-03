import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { DatabaseConfigService } from './config/database.config';
import { AppConfigService } from './config/app.config';

// Entities
import { User } from './entities/user.entity';
import { Organization } from './entities/organization.entity';
import { Agent } from './entities/agent.entity';
import { Lead } from './entities/lead.entity';
import { Ticket } from './entities/ticket.entity';
import { CallRecording } from './entities/call-recording.entity';
import { Disposition } from './entities/disposition.entity';
import { AIPrompt } from './entities/ai-prompt.entity';
import { EmailTemplate } from './entities/email-template.entity';
import { Provider } from './entities/provider.entity';
import { Subscription } from './entities/subscription.entity';
import { AuditLog } from './entities/audit-log.entity';
import { CallbackRule } from './entities/callback-rule.entity';
import { SLARule } from './entities/sla-rule.entity';
import { Analytics } from './entities/analytics.entity';
import { Campaign } from './entities/campaign.entity';
import { SmartLink } from './entities/smart-link.entity';
import { LinkClick } from './entities/link-click.entity';
import { VisitorSession } from './entities/visitor-session.entity';
import { PageView } from './entities/page-view.entity';
import { LeadAttribution } from './entities/lead-attribution.entity';
import { RetargetingPixel } from './entities/retargeting-pixel.entity';
import { QRCode } from './entities/qr-code.entity';
import { ABTest } from './entities/ab-test.entity';

// Modules
import { UsersModule } from './modules/users/users.module';
import { OrganizationsModule } from './modules/organizations/organizations.module';
import { AgentsModule } from './modules/agents/agents.module';
import { LeadsModule } from './modules/leads/leads.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { DispositionsModule } from './modules/dispositions/dispositions.module';
import { AIPromptsModule } from './modules/ai-prompts/ai-prompts.module';
import { EmailTemplatesModule } from './modules/email-templates/email-templates.module';
import { ProvidersModule } from './modules/providers/providers.module';
import { BillingModule } from './modules/billing/billing.module';
import { AuditLogsModule } from './modules/audit-logs/audit-logs.module';
import { CallbackRulesModule } from './modules/callback-rules/callback-rules.module';
import { SLARulesModule } from './modules/sla-rules/sla-rules.module';
import { CallingModule } from './modules/calling/calling.module';
import { TrackingModule } from './modules/tracking/tracking.module';
import { AgentWorkspaceModule } from './modules/agent-workspace/agent-workspace.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbConfig = new DatabaseConfigService();
        return dbConfig.createTypeOrmOptions();
      },
    }),
    TypeOrmModule.forFeature([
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
    ]),
    AuthModule,
    UsersModule,
    OrganizationsModule,
    AgentsModule,
    LeadsModule,
    TicketsModule,
    AnalyticsModule,
    DispositionsModule,
    AIPromptsModule,
    EmailTemplatesModule,
    ProvidersModule,
    BillingModule,
    AuditLogsModule,
    CallbackRulesModule,
    SLARulesModule,
    CallingModule,
    TrackingModule,
    AgentWorkspaceModule,
  ],
  providers: [DatabaseConfigService, AppConfigService],
  exports: [AppConfigService],
})
export class AppModule {}
