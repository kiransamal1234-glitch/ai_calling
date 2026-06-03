import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';
import { Agent } from './agent.entity';

@Entity('analytics')
export class Analytics {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'int', default: 0 })
  totalCalls: number;

  @Column({ type: 'int', default: 0 })
  incomingCalls: number;

  @Column({ type: 'int', default: 0 })
  outgoingCalls: number;

  @Column({ type: 'int', default: 0 })
  missedCalls: number;

  @Column({ type: 'int', default: 0 })
  totalTickets: number;

  @Column({ type: 'int', default: 0 })
  resolvedTickets: number;

  @Column({ type: 'int', default: 0 })
  totalLeads: number;

  @Column({ type: 'int', default: 0 })
  convertedLeads: number;

  @Column({ type: 'float', default: 0 })
  averageCallDuration: number; // in seconds

  @Column({ type: 'float', default: 0 })
  conversionRate: number;

  @Column({ type: 'float', default: 0 })
  slaCompliance: number;

  @ManyToOne(() => Agent, { nullable: true })
  agent: Agent;

  @Column('uuid', { nullable: true })
  agentId: string;

  @ManyToOne(() => Organization)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;
}
