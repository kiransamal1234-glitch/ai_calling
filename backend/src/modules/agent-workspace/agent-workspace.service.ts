import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from '../../entities/lead.entity';
import { Ticket } from '../../entities/ticket.entity';
import { Organization } from '../../entities/organization.entity';
import { CallRecording } from '../../entities/call-recording.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';

@Injectable()
export class AgentWorkspaceService {
  constructor(
    @InjectRepository(Lead)
    private leadsRepository: Repository<Lead>,
    @InjectRepository(Ticket)
    private ticketsRepository: Repository<Ticket>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
    @InjectRepository(CallRecording)
    private callRecordingsRepository: Repository<CallRecording>,
  ) {}

  async getQueue(agentId?: string): Promise<any[]> {
    const organizationId = await getDefaultOrganizationId(this.organizationsRepository);
    const query = this.leadsRepository
      .createQueryBuilder('lead')
      .leftJoinAndSelect('lead.assignedAgent', 'assignedAgent')
      .leftJoinAndSelect('lead.tickets', 'tickets')
      .where('lead.organizationId = :organizationId', { organizationId })
      .andWhere('lead.communicated = false')
      .andWhere("lead.aiCallStatus IN (:...statuses)", {
        statuses: ['queued', 'completed', 'needs_agent_review'],
      });

    if (agentId) {
      query.andWhere('lead.assignedAgentId = :agentId', { agentId });
    }

    const leads = await query.orderBy('lead.createdAt', 'DESC').getMany();
    return this.attachLatestRecording(leads);
  }

  async getCommunicated(agentId?: string): Promise<any[]> {
    const organizationId = await getDefaultOrganizationId(this.organizationsRepository);
    const query = this.leadsRepository
      .createQueryBuilder('lead')
      .leftJoinAndSelect('lead.assignedAgent', 'assignedAgent')
      .leftJoinAndSelect('lead.tickets', 'tickets')
      .where('lead.organizationId = :organizationId', { organizationId })
      .andWhere('lead.communicated = true');

    if (agentId) {
      query.andWhere('lead.assignedAgentId = :agentId', { agentId });
    }

    const leads = await query.orderBy('lead.submittedAt', 'DESC').getMany();
    return this.attachLatestRecording(leads);
  }

  async submitLead(id: string, payload: any): Promise<any> {
    const lead = await this.leadsRepository.findOne({
      where: { id },
      relations: ['tickets', 'assignedAgent'],
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    const finalDisposition = payload.disposition || lead.autoDisposition || 'callback_required';
    const nextStatus = this.mapDispositionToLeadStatus(finalDisposition);
    const submittedAt = new Date();
    const mergedNotes = [lead.notes, payload.notes]
      .filter(Boolean)
      .join('\n\n');

    await this.leadsRepository.update(id, {
      status: nextStatus,
      notes: mergedNotes,
      autoDisposition: finalDisposition,
      emailDraft: payload.emailDraft || lead.emailDraft,
      communicated: true,
      submittedAt,
      metadata: {
        ...(lead.metadata || {}),
        submittedByAgentAt: submittedAt.toISOString(),
        finalDisposition,
        agentNotes: payload.notes || '',
      },
    });

    const openTickets = lead.tickets?.filter((ticket) => ticket.status !== 'resolved') || [];
    await Promise.all(
      openTickets.map((ticket) =>
        this.ticketsRepository.update(ticket.id, {
          status: finalDisposition === 'not_interested' ? 'closed' : 'resolved',
          resolutionNotes: payload.notes || `Submitted with disposition: ${finalDisposition}`,
          resolvedAt: submittedAt,
        }),
      ),
    );

    const updatedLead = await this.leadsRepository.findOne({
      where: { id },
      relations: ['tickets', 'assignedAgent'],
    });
    const [withRecording] = await this.attachLatestRecording([updatedLead]);
    return withRecording;
  }

  private mapDispositionToLeadStatus(disposition: string): string {
    const statusMap = {
      appointment_booked: 'qualified',
      interested: 'qualified',
      callback_required: 'contacted',
      not_interested: 'lost',
      converted: 'converted',
    };

    return statusMap[disposition] || 'contacted';
  }

  private async attachLatestRecording(leads: Lead[]): Promise<any[]> {
    return Promise.all(
      leads.map(async (lead) => {
        const ticketIds = lead.tickets?.map((ticket) => ticket.id) || [];
        const recording = ticketIds.length
          ? await this.callRecordingsRepository
              .createQueryBuilder('recording')
              .where('recording.ticketId IN (:...ticketIds)', { ticketIds })
              .orderBy('recording.createdAt', 'DESC')
              .getOne()
          : null;

        return {
          ...lead,
          latestRecording: recording,
        };
      }),
    );
  }
}
