import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../../entities/audit-log.entity';
import { Organization } from '../../entities/organization.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';

@Injectable()
export class AuditLogsService {
  constructor(
    @InjectRepository(AuditLog)
    private auditLogsRepository: Repository<AuditLog>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  async create(payload: Partial<AuditLog>): Promise<AuditLog> {
    const organizationId =
      payload.organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    return this.auditLogsRepository.save(this.auditLogsRepository.create({ ...payload, organizationId }));
  }

  async findAll(organizationId?: string): Promise<AuditLog[]> {
    const tenantId = organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    return this.auditLogsRepository.find({
      where: { organizationId: tenantId },
      order: { createdAt: 'DESC' },
      take: 100,
    });
  }
}
