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
import { Ticket } from './ticket.entity';
import { Agent } from './agent.entity';

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  phoneNumber: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  source: string; // 'web', 'phone', 'email', 'social', etc.

  @Column({ nullable: true })
  medium: string;

  @Column({ nullable: true })
  campaignId: string;

  @Column({ nullable: true })
  smartLinkId: string;

  @Column({ nullable: true })
  utmSource: string;

  @Column({ nullable: true })
  utmMedium: string;

  @Column({ nullable: true })
  utmCampaign: string;

  @Column({ nullable: true })
  utmTerm: string;

  @Column({ nullable: true })
  utmContent: string;

  @Column({ nullable: true })
  referrer: string;

  @Column({ nullable: true })
  landingPageUrl: string;

  @Column({ nullable: true })
  firstTouchSource: string;

  @Column({ nullable: true })
  lastTouchSource: string;

  @Column({ nullable: true })
  visitorId: string;

  @Column({ nullable: true })
  sessionId: string;

  @Column({ nullable: true })
  deviceType: string;

  @Column({ nullable: true })
  browser: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  country: string;

  @Column({ nullable: true })
  ipAddress: string;

  @Column({ default: 'new' })
  status: string; // 'new', 'contacted', 'qualified', 'lost', 'converted'

  @ManyToOne(() => Agent, { nullable: true })
  assignedAgent: Agent;

  @Column('uuid', { nullable: true })
  assignedAgentId: string;

  @Column({ default: 'not_started' })
  aiCallStatus: string; // 'not_started', 'queued', 'completed', 'needs_agent_review'

  @Column({ type: 'timestamptz', nullable: true })
  aiCallScheduledAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  aiCallCompletedAt: Date;

  @Column({ type: 'text', nullable: true })
  transcript: string;

  @Column({ type: 'text', nullable: true })
  aiSummary: string;

  @Column({ nullable: true })
  autoDisposition: string;

  @Column({ type: 'text', nullable: true })
  emailDraft: string;

  @Column({ nullable: true })
  recordingUrl: string;

  @Column({ type: 'int', nullable: true })
  callDuration: number;

  @Column({ type: 'float', nullable: true })
  callSentiment: number;

  @Column({ default: false })
  communicated: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  submittedAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: any;

  @Column({ nullable: true })
  notes: string;

  @ManyToOne(() => Organization, (org) => org.leads)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @OneToMany(() => Ticket, (ticket) => ticket.lead)
  tickets: Ticket[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
