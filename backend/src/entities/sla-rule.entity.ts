import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';

@Entity('sla_rules')
export class SLARule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: 'ticket' })
  applicableTo: string; // 'ticket', 'callback', 'ticket_and_callback'

  @Column({ type: 'int' })
  responseTimeMinutes: number;

  @Column({ type: 'int' })
  resolutionTimeMinutes: number;

  @Column({ type: 'int', default: 0 })
  escalationMinutes: number;

  @Column({ default: 'all' })
  priority: string; // 'low', 'medium', 'high', 'urgent', 'all'

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'jsonb', nullable: true })
  actions: any; // actions to take if SLA is violated

  @ManyToOne(() => Organization)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
