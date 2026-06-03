import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agent } from '../../entities/agent.entity';
import { Organization } from '../../entities/organization.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';
import { CreateAgentDto, UpdateAgentDto } from './dtos/agent.dto';

@Injectable()
export class AgentsService {
  constructor(
    @InjectRepository(Agent)
    private agentsRepository: Repository<Agent>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  async create(createAgentDto: CreateAgentDto): Promise<Agent> {
    const organizationId =
      createAgentDto.organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    const agent = this.agentsRepository.create({ ...createAgentDto, organizationId });
    return this.agentsRepository.save(agent);
  }

  async findAll(organizationId?: string): Promise<Agent[]> {
    const tenantId = organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    return this.agentsRepository.find({
      where: { organizationId: tenantId, isActive: true },
      relations: ['tickets'],
    });
  }

  async findById(id: string): Promise<Agent> {
    return this.agentsRepository.findOne({
      where: { id },
      relations: ['tickets'],
    });
  }

  async update(id: string, updateAgentDto: UpdateAgentDto): Promise<Agent> {
    await this.agentsRepository.update(id, updateAgentDto);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.agentsRepository.update(id, { isActive: false });
  }

  async getAgentStats(agentId: string): Promise<any> {
    const agent = await this.findById(agentId);
    return {
      id: agent.id,
      name: `${agent.firstName} ${agent.lastName}`,
      email: agent.email,
      totalCallsHandled: agent.totalCallsHandled,
      averageCallDuration: agent.averageCallDuration,
      conversionRate: agent.conversionRate,
      lastCallAt: agent.lastCallAt,
      activeTickets: agent.tickets?.length || 0,
    };
  }
}
