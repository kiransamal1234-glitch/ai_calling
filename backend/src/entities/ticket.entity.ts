import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Organization } from './organization.entity';
import { Lead } from './lead.entity';
import { Agent } from './agent.entity';
import { CallRecording } from './call-recording.entity';
import { Disposition } from './disposition.entity';

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  ticketNumber: string;

  @Column()
  subject: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    default: 'open',
    enum: ['open', 'in-progress', 'resolved', 'closed'],
  })
  status: string;

  @Column({ type: 'enum', enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' })
  priority: string;

  @ManyToOne(() => Organization, (org) => org.tickets)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @ManyToOne(() => Lead, (lead) => lead.tickets)
  lead: Lead;

  @Column('uuid', { nullable: true })
  leadId: string;

  @ManyToOne(() => Agent, (agent) => agent.tickets, { nullable: true })
  assignedAgent: Agent;

  @Column('uuid', { nullable: true })
  assignedAgentId: string;

  @OneToMany(() => CallRecording, (recording) => recording.ticket)
  callRecordings: CallRecording[];

  @ManyToOne(() => Disposition, { nullable: true })
  disposition: Disposition;

  @Column('uuid', { nullable: true })
  dispositionId: string;

  @Column({ type: 'timestamptz', nullable: true })
  resolvedAt: Date;

  @Column({ nullable: true })
  resolutionNotes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
