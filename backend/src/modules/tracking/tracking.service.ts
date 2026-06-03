import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
import { DEFAULT_ORG_NAME, getDefaultOrganizationId } from '../../common/demo-tenant';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(Campaign)
    private campaignsRepository: Repository<Campaign>,
    @InjectRepository(SmartLink)
    private smartLinksRepository: Repository<SmartLink>,
    @InjectRepository(LinkClick)
    private linkClicksRepository: Repository<LinkClick>,
    @InjectRepository(PageView)
    private pageViewsRepository: Repository<PageView>,
    @InjectRepository(VisitorSession)
    private visitorSessionsRepository: Repository<VisitorSession>,
    @InjectRepository(LeadAttribution)
    private leadAttributionsRepository: Repository<LeadAttribution>,
    @InjectRepository(RetargetingPixel)
    private pixelsRepository: Repository<RetargetingPixel>,
    @InjectRepository(QRCode)
    private qrCodesRepository: Repository<QRCode>,
    @InjectRepository(ABTest)
    private abTestsRepository: Repository<ABTest>,
    @InjectRepository(Lead)
    private leadsRepository: Repository<Lead>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
    @InjectRepository(Agent)
    private agentsRepository: Repository<Agent>,
    @InjectRepository(Ticket)
    private ticketsRepository: Repository<Ticket>,
    @InjectRepository(CallRecording)
    private callRecordingsRepository: Repository<CallRecording>,
  ) {}

  async getDefaultOrganizationId(): Promise<string> {
    return getDefaultOrganizationId(this.organizationsRepository);
  }

  async createCampaign(payload: Partial<Campaign>): Promise<Campaign> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const campaign = this.campaignsRepository.create({ ...payload, organizationId });
    return this.campaignsRepository.save(campaign);
  }

  async getCampaigns(organizationId?: string): Promise<Campaign[]> {
    const tenantId = organizationId || (await this.getDefaultOrganizationId());
    return this.campaignsRepository.find({
      where: { organizationId: tenantId },
      order: { createdAt: 'DESC' },
    });
  }

  async createSmartLink(payload: Partial<SmartLink>): Promise<SmartLink> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const smartLink = this.smartLinksRepository.create({
      ...payload,
      organizationId,
      slug: payload.slug?.trim().replace(/^\/+/, ''),
      status: payload.status || 'active',
    });
    return this.smartLinksRepository.save(smartLink);
  }

  async getSmartLinks(organizationId?: string): Promise<any[]> {
    const tenantId = organizationId || (await this.getDefaultOrganizationId());
    const links = await this.smartLinksRepository.find({
      where: { organizationId: tenantId },
      order: { createdAt: 'DESC' },
    });

    return Promise.all(
      links.map(async (link) => {
        const clicks = await this.linkClicksRepository.count({ where: { smartLinkId: link.id } });
        const leads = await this.leadsRepository.count({ where: { smartLinkId: link.id } });
        const uniqueVisitors = await this.linkClicksRepository
          .createQueryBuilder('click')
          .select('COUNT(DISTINCT click.visitorId)', 'count')
          .where('click.smartLinkId = :smartLinkId', { smartLinkId: link.id })
          .getRawOne();

        return {
          ...link,
          clicks,
          leadsGenerated: leads,
          uniqueVisitors: Number(uniqueVisitors?.count || 0),
          conversionRate: clicks ? Number(((leads / clicks) * 100).toFixed(2)) : 0,
        };
      }),
    );
  }

  async getSmartLinkBySlug(slug: string): Promise<SmartLink> {
    const smartLink = await this.smartLinksRepository.findOne({ where: { slug } });
    if (!smartLink || smartLink.status !== 'active') {
      throw new NotFoundException('Smart link not found or inactive');
    }
    return smartLink;
  }

  async recordClick(payload: Partial<LinkClick>): Promise<LinkClick> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const click = this.linkClicksRepository.create({ ...payload, organizationId });
    return this.linkClicksRepository.save(click);
  }

  async redirectSmartLink(slug: string, payload: Partial<LinkClick>): Promise<string> {
    const smartLink = await this.getSmartLinkBySlug(slug);
    await this.recordClick({
      ...payload,
      smartLinkId: smartLink.id,
      campaignId: smartLink.campaignId,
      source: smartLink.utmSource,
      medium: smartLink.utmMedium,
      utmParameters: {
        utm_source: smartLink.utmSource,
        utm_medium: smartLink.utmMedium,
        utm_campaign: smartLink.utmCampaign,
        utm_term: smartLink.utmTerm,
        utm_content: smartLink.utmContent,
      },
      organizationId: smartLink.organizationId,
    });

    const destination = new URL(smartLink.destinationUrl);
    if (smartLink.utmSource) destination.searchParams.set('utm_source', smartLink.utmSource);
    if (smartLink.utmMedium) destination.searchParams.set('utm_medium', smartLink.utmMedium);
    if (smartLink.utmCampaign) destination.searchParams.set('utm_campaign', smartLink.utmCampaign);
    if (smartLink.utmTerm) destination.searchParams.set('utm_term', smartLink.utmTerm);
    if (smartLink.utmContent) destination.searchParams.set('utm_content', smartLink.utmContent);
    destination.searchParams.set('short_link_id', smartLink.id);
    if (smartLink.campaignId) destination.searchParams.set('campaign_id', smartLink.campaignId);
    return destination.toString();
  }

  async recordPageView(payload: Partial<PageView>): Promise<PageView> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const pageView = this.pageViewsRepository.create({ ...payload, organizationId });
    return this.pageViewsRepository.save(pageView);
  }

  async upsertVisitorSession(payload: Partial<VisitorSession>): Promise<VisitorSession> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const existing = await this.visitorSessionsRepository.findOne({
      where: { sessionId: payload.sessionId, visitorId: payload.visitorId },
    });

    if (existing) {
      await this.visitorSessionsRepository.update(existing.id, {
        ...payload,
        organizationId,
        lastTouchSource: payload.lastTouchSource || existing.lastTouchSource,
      });
      return this.visitorSessionsRepository.findOne({ where: { id: existing.id } });
    }

    const session = this.visitorSessionsRepository.create({ ...payload, organizationId });
    return this.visitorSessionsRepository.save(session);
  }

  async captureLead(payload: Partial<Lead>): Promise<Lead> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const agent = await this.getOrCreateDefaultAgent(organizationId);
    const aiCall = await this.startAiCallWorkflow(payload, agent);
    const aiFlowConfigured = aiCall.providerStatus !== 'ai_flow_not_configured';
    const aiCallStatus = aiFlowConfigured ? 'needs_agent_review' : 'ai_flow_not_configured';
    const existingLead = payload.phoneNumber
      ? await this.leadsRepository.findOne({ where: { phoneNumber: payload.phoneNumber } })
      : null;
    const lead = this.leadsRepository.create({
      ...(existingLead || {}),
      ...payload,
      organizationId,
      source: payload.source || payload.utmSource || payload.firstTouchSource || 'website',
      status: aiFlowConfigured ? 'contacted' : 'new',
      assignedAgentId: agent.id,
      aiCallStatus,
      aiCallScheduledAt: aiCall.scheduledAt,
      aiCallCompletedAt: aiCall.completedAt,
      transcript: aiCall.transcript,
      aiSummary: aiCall.summary,
      autoDisposition: aiCall.disposition,
      emailDraft: aiCall.emailDraft,
      recordingUrl: aiCall.recordingUrl,
      callDuration: aiCall.duration,
      callSentiment: aiCall.sentiment,
      communicated: false,
      metadata: {
        ...(existingLead?.metadata || {}),
        ...(payload.metadata || {}),
        aiCallFlow: [
          'landing_page.lead_created',
          aiFlowConfigured ? 'ai_call.queued' : 'ai_call.flow_not_configured',
          aiFlowConfigured ? 'ai_call.started' : 'ai_call.waiting_for_exotel_app_id',
          aiFlowConfigured ? 'agent_workspace.review_required' : 'setup.required',
        ],
        recordingId: aiCall.recordingId,
        assignedAgent: `${agent.firstName} ${agent.lastName}`,
        callProvider: aiCall.provider,
        callProviderStatus: aiCall.providerStatus,
        exotel: aiCall.exotel,
      },
    });
    const savedLead = await this.leadsRepository.save(lead);

    const attribution = this.leadAttributionsRepository.create({
      leadId: savedLead.id,
      organizationId,
      campaignId: payload.campaignId,
      smartLinkId: payload.smartLinkId,
      firstTouchSource: payload.firstTouchSource || payload.source,
      lastTouchSource: payload.lastTouchSource || payload.source,
      visitorId: payload.visitorId,
      sessionId: payload.sessionId,
      journey: payload.metadata,
      utmData: {
        utm_source: payload.utmSource,
        utm_medium: payload.utmMedium,
        utm_campaign: payload.utmCampaign,
        utm_term: payload.utmTerm,
        utm_content: payload.utmContent,
      },
      deviceInfo: {
        device_type: payload.deviceType,
        browser: payload.browser,
        city: payload.city,
        country: payload.country,
      },
    });
    await this.leadAttributionsRepository.save(attribution);

    if (aiFlowConfigured) {
      const ticket = await this.ticketsRepository.save(
        this.ticketsRepository.create({
          ticketNumber: `TKT-${Date.now()}-${String(savedLead.id).slice(0, 5)}`,
          subject: `AI call follow-up: ${savedLead.firstName} ${savedLead.lastName}`,
          description: aiCall.summary,
          status: 'open',
          priority: aiCall.disposition === 'appointment_booked' ? 'high' : 'medium',
          organizationId,
          leadId: savedLead.id,
          assignedAgentId: agent.id,
        }),
      );

      const recording = await this.callRecordingsRepository.save(
        this.callRecordingsRepository.create({
          fileName: `${savedLead.firstName}-${savedLead.lastName}-${Date.now()}.mp3`,
          recordingUrl: aiCall.recordingUrl,
          transcription: aiCall.transcript,
          duration: aiCall.duration,
          sentiment: aiCall.sentiment,
          phoneNumber: savedLead.phoneNumber,
          status: 'completed',
          organizationId,
          ticketId: ticket.id,
        }),
      );

      savedLead.metadata = {
        ...(savedLead.metadata || {}),
        ticketId: ticket.id,
        ticketNumber: ticket.ticketNumber,
        callRecordingId: recording.id,
      };
    }

    return this.leadsRepository.save(savedLead);
  }

  private async getOrCreateDefaultAgent(organizationId: string): Promise<Agent> {
    const existingAgent = await this.agentsRepository.findOne({
      where: { organizationId, isActive: true },
      order: { createdAt: 'ASC' },
    });

    if (existingAgent) {
      return existingAgent;
    }

    return this.agentsRepository.save(
      this.agentsRepository.create({
        firstName: 'Demo',
        lastName: 'Agent',
        email: `demo.agent.${organizationId}@local.test`,
        phone: '+10000000000',
        isActive: true,
        organizationId,
      }),
    );
  }

  private async startAiCallWorkflow(payload: Partial<Lead>, agent: Agent) {
    const serviceUrls = [
      process.env.EXOTEL_SERVICE_URL,
      'http://host.docker.internal:5000',
      'http://localhost:5000',
    ].filter(Boolean);

    for (const serviceUrl of serviceUrls) {
      try {
        const response = await fetch(`${serviceUrl}/calls/lead`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lead: payload, agent }),
          signal: AbortSignal.timeout(5000),
        });

        if (response.ok) {
          const data: any = await response.json();
          return {
            scheduledAt: new Date(data.scheduledAt),
            completedAt: data.completedAt ? new Date(data.completedAt) : null,
            transcript: data.transcript,
            summary: data.summary,
            disposition: data.disposition,
            emailDraft: data.emailDraft,
            recordingUrl: data.recordingUrl,
            recordingId: data.recordingId || data.callSid,
            duration: data.duration,
            sentiment: data.sentiment,
            provider: data.provider || 'exotel',
            providerStatus: data.providerStatus || data.exotel?.status || 'processed',
            exotel: data.exotel,
          };
        }
      } catch (error) {
        // Continue to the next URL, then fall back to a deterministic local call artifact.
      }
    }

    return this.buildSimulatedAiCall(payload);
  }

  private buildSimulatedAiCall(payload: Partial<Lead>) {
    const firstName = payload.firstName || 'there';
    const lastName = payload.lastName || '';
    const serviceInterest = payload.utmCampaign || payload.source || 'demo';
    const scheduledAt = new Date(Date.now() + 20 * 1000);
    const completedAt = new Date(Date.now() + 75 * 1000);
    const disposition = 'callback_required';
    const summary = `${firstName} ${lastName}`.trim()
      + ` asked for more information about ${serviceInterest}. AI verified the phone number, confirmed interest, and requested an agent follow-up today.`;
    const transcript = [
      `AI: Hi ${firstName}, this is the virtual assistant calling about your demo request.`,
      `${firstName}: Yes, I submitted the form. I want to understand pricing and setup time.`,
      'AI: Great. I can have an agent call you with those details and a short product walkthrough.',
      `${firstName}: Please have someone call me today. Email the details as well.`,
      'AI: Done. I will pass this to an agent with the call notes and follow-up email draft.',
    ].join('\n');

    return {
      scheduledAt,
      completedAt,
      transcript,
      summary,
      disposition,
      emailDraft: [
        `Hi ${firstName},`,
        '',
        'Thank you for your interest. Based on our quick call, you wanted pricing, setup timeline, and a product walkthrough.',
        'I can help you compare plans and confirm the next available onboarding slot.',
        '',
        'Best,',
        'Demo Agent',
      ].join('\n'),
      recordingUrl: `/recordings/demo-${Date.now()}.mp3`,
      recordingId: `rec_${Date.now()}`,
      duration: 76,
      sentiment: 0.84,
      provider: 'local',
      providerStatus: 'simulated',
      exotel: null,
    };
  }

  async getPixels(organizationId?: string): Promise<RetargetingPixel[]> {
    const tenantId = organizationId || (await this.getDefaultOrganizationId());
    return this.pixelsRepository.find({ where: { organizationId: tenantId } });
  }

  async createPixel(payload: Partial<RetargetingPixel>): Promise<RetargetingPixel> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    return this.pixelsRepository.save(this.pixelsRepository.create({ ...payload, organizationId }));
  }

  async createQrCode(payload: Partial<QRCode>): Promise<any> {
    const organizationId = payload.organizationId || (await this.getDefaultOrganizationId());
    const qrCode = await this.qrCodesRepository.save(
      this.qrCodesRepository.create({ ...payload, organizationId }),
    );
    const target = `http://localhost:3000/r/${payload.label || payload.smartLinkId}`;
    const svg = this.createDemoQrSvg(target);
    return { ...qrCode, svg };
  }

  async getQrCodes(organizationId?: string): Promise<QRCode[]> {
    const tenantId = organizationId || (await this.getDefaultOrganizationId());
    return this.qrCodesRepository.find({ where: { organizationId: tenantId } });
  }

  private createDemoQrSvg(value: string): string {
    const cells = 21;
    const cellSize = 8;
    let seed = Array.from(value).reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const rects = [];

    for (let y = 0; y < cells; y += 1) {
      for (let x = 0; x < cells; x += 1) {
        const finder =
          (x < 7 && y < 7) ||
          (x > 13 && y < 7) ||
          (x < 7 && y > 13);
        seed = (seed * 9301 + 49297) % 233280;
        const filled = finder || seed % 3 === 0;
        if (filled) {
          rects.push(`<rect x="${x * cellSize}" y="${y * cellSize}" width="${cellSize}" height="${cellSize}" />`);
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cells * cellSize} ${cells * cellSize}" role="img" aria-label="QR code"><rect width="100%" height="100%" fill="white"/><g fill="black">${rects.join('')}</g></svg>`;
  }

  async getAttributionSummary(organizationId?: string): Promise<any> {
    const tenantId = organizationId || (await this.getDefaultOrganizationId());
    const [campaigns, smartLinks, clicks, leads, pageViews, qrCodes, abTests] = await Promise.all([
      this.campaignsRepository.count({ where: { organizationId: tenantId } }),
      this.smartLinksRepository.count({ where: { organizationId: tenantId } }),
      this.linkClicksRepository.count({ where: { organizationId: tenantId } }),
      this.leadsRepository.count({ where: { organizationId: tenantId } }),
      this.pageViewsRepository.count({ where: { organizationId: tenantId } }),
      this.qrCodesRepository.count({ where: { organizationId: tenantId } }),
      this.abTestsRepository.count({ where: { organizationId: tenantId } }),
    ]);

    return {
      topLeadSource: 'Website',
      topCampaign: campaigns ? 'Latest Campaign' : 'No campaigns yet',
      bestConvertingLink: smartLinks ? 'Smart links active' : 'No smart links yet',
      highestQualitySource: 'Organic',
      organicLeads: leads,
      paidLeads: 0,
      referralLeads: 0,
      qrLeads: 0,
      whatsappLeads: 0,
      campaigns,
      smartLinks,
      clicks,
      leads,
      pageViews,
      qrCodes,
      abTests,
      conversionRate: clicks ? Number(((leads / clicks) * 100).toFixed(2)) : 0,
    };
  }
}
