import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from '../../entities/ticket.entity';
import { Organization } from '../../entities/organization.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';
import { CreateTicketDto, UpdateTicketDto } from './dtos/ticket.dto';

@Injectable()
export class TicketsService {
  private ticketCounter = 0;

  constructor(
    @InjectRepository(Ticket)
    private ticketsRepository: Repository<Ticket>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  async create(createTicketDto: CreateTicketDto): Promise<Ticket> {
    const organizationId =
      createTicketDto.organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    const ticketNumber = `TKT-${Date.now()}-${++this.ticketCounter}`;
    const ticket = this.ticketsRepository.create({
      ...createTicketDto,
      organizationId,
      ticketNumber,
    });
    return this.ticketsRepository.save(ticket);
  }

  async findAll(organizationId?: string, status?: string): Promise<Ticket[]> {
    const tenantId = organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    const query = this.ticketsRepository.createQueryBuilder('ticket');
    query.where('ticket.organizationId = :organizationId', { organizationId: tenantId });
    if (status) {
      query.andWhere('ticket.status = :status', { status });
    }
    return query
      .leftJoinAndSelect('ticket.lead', 'lead')
      .leftJoinAndSelect('ticket.assignedAgent', 'agent')
      .leftJoinAndSelect('ticket.disposition', 'disposition')
      .getMany();
  }

  async findById(id: string): Promise<Ticket> {
    return this.ticketsRepository.findOne({
      where: { id },
      relations: ['lead', 'assignedAgent', 'disposition', 'callRecordings'],
    });
  }

  async update(id: string, updateTicketDto: UpdateTicketDto): Promise<Ticket> {
    await this.ticketsRepository.update(id, updateTicketDto);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.ticketsRepository.remove(await this.findById(id));
  }

  async assignToAgent(ticketId: string, agentId: string): Promise<Ticket> {
    await this.ticketsRepository.update(ticketId, { assignedAgentId: agentId });
    return this.findById(ticketId);
  }

  async getTicketsByAgent(agentId: string): Promise<Ticket[]> {
    return this.ticketsRepository.find({
      where: { assignedAgentId: agentId },
      relations: ['lead', 'disposition'],
    });
  }
}
