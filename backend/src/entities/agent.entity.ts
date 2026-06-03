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

@Entity('agents')
export class Agent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: 0 })
  totalCallsHandled: number;

  @Column({ default: 0 })
  averageCallDuration: number; // in seconds

  @Column({ type: 'float', default: 0 })
  conversionRate: number; // percentage

  @Column({ type: 'timestamptz', nullable: true })
  lastCallAt: Date;

  @ManyToOne(() => Organization, (org) => org.agents)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @OneToMany(() => Ticket, (ticket) => ticket.assignedAgent)
  tickets: Ticket[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
