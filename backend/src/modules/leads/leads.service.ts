import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from '../../entities/lead.entity';
import { Organization } from '../../entities/organization.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';
import { CreateLeadDto, UpdateLeadDto } from './dtos/lead.dto';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private leadsRepository: Repository<Lead>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  async create(createLeadDto: CreateLeadDto): Promise<Lead> {
    const organizationId =
      createLeadDto.organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    const lead = this.leadsRepository.create({ ...createLeadDto, organizationId });
    return this.leadsRepository.save(lead);
  }

  async findAll(organizationId?: string, status?: string): Promise<Lead[]> {
    const tenantId = organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    const query = this.leadsRepository.createQueryBuilder('lead');
    query.where('lead.organizationId = :organizationId', { organizationId: tenantId });
    if (status) {
      query.andWhere('lead.status = :status', { status });
    }
    return query.leftJoinAndSelect('lead.tickets', 'tickets').getMany();
  }

  async findById(id: string): Promise<Lead> {
    return this.leadsRepository.findOne({
      where: { id },
      relations: ['tickets'],
    });
  }

  async update(id: string, updateLeadDto: UpdateLeadDto): Promise<Lead> {
    await this.leadsRepository.update(id, updateLeadDto);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.leadsRepository.remove(await this.findById(id));
  }

  async getLeadsByStatus(organizationId: string, status: string): Promise<Lead[]> {
    return this.leadsRepository.find({
      where: { organizationId, status },
      relations: ['tickets'],
    });
  }
}
