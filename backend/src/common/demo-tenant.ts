import { Repository } from 'typeorm';
import { Organization } from '../entities/organization.entity';

export const DEFAULT_ORG_NAME = 'Demo Tenant';

export async function getDefaultOrganizationId(
  organizationsRepository: Repository<Organization>,
): Promise<string> {
  const existing = await organizationsRepository.findOne({
    where: { name: DEFAULT_ORG_NAME },
  });
  if (existing) {
    return existing.id;
  }

  const organization = organizationsRepository.create({
    name: DEFAULT_ORG_NAME,
    description: 'Default tenant for local demo mode.',
    website: 'http://localhost:3001',
  });

  try {
    return (await organizationsRepository.save(organization)).id;
  } catch (error) {
    const createdByParallelRequest = await organizationsRepository.findOne({
      where: { name: DEFAULT_ORG_NAME },
    });
    if (createdByParallelRequest) {
      return createdByParallelRequest.id;
    }
    throw error;
  }
}
