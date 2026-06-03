import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';
import { Agent } from './agent.entity';

@Entity('callback_rules')
export class CallbackRule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'jsonb' })
  conditions: any; // conditions for when to trigger callback

  @Column({ type: 'int' })
  delayMinutes: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'int', default: 3 })
  maxRetries: number;

  @ManyToOne(() => Agent, { nullable: true })
  assignedAgent: Agent;

  @Column('uuid', { nullable: true })
  assignedAgentId: string;

  @ManyToOne(() => Organization)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
