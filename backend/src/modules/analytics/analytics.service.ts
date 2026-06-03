import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agent } from '../../entities/agent.entity';
import { Lead } from '../../entities/lead.entity';
import { Ticket } from '../../entities/ticket.entity';
import { LinkClick } from '../../entities/link-click.entity';
import { Organization } from '../../entities/organization.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Agent)
    private agentsRepository: Repository<Agent>,
    @InjectRepository(Lead)
    private leadsRepository: Repository<Lead>,
    @InjectRepository(Ticket)
    private ticketsRepository: Repository<Ticket>,
    @InjectRepository(LinkClick)
    private linkClicksRepository: Repository<LinkClick>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  async getDashboard(organizationId?: string): Promise<any> {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      organizationId || '',
    );
    const tenantId = isUuid
      ? organizationId
      : await getDefaultOrganizationId(this.organizationsRepository);
    const [activeAgents, totalLeads, openTickets, closedTickets, smartLinkClicks] = await Promise.all([
      this.agentsRepository.count({ where: { organizationId: tenantId, isActive: true } }),
      this.leadsRepository.count({ where: { organizationId: tenantId } }),
      this.ticketsRepository.count({ where: { organizationId: tenantId, status: 'open' } }),
      this.ticketsRepository.count({ where: { organizationId: tenantId, status: 'closed' } }),
      this.linkClicksRepository.count({ where: { organizationId: tenantId } }),
    ]);

    return {
      totalCalls: smartLinkClicks,
      totalLeads,
      totalTickets: openTickets,
      openTickets,
      closedTickets,
      activeAgents,
      appointmentsToday: 0,
      leadSources: smartLinkClicks,
      revenue: 0,
    };
  }
}
