import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  planName: string;

  @Column({ type: 'int' })
  price: number; // in cents

  @Column()
  currency: string;

  @Column({ default: 'monthly' })
  billingCycle: string; // 'monthly', 'yearly', 'custom'

  @Column({
    default: 'active',
    enum: ['active', 'canceled', 'suspended', 'trial'],
  })
  status: string;

  @Column({ nullable: true })
  stripeCustomerId: string;

  @Column({ nullable: true })
  stripeSubscriptionId: string;

  @Column({ nullable: true })
  features: string; // JSON string of enabled features

  @Column({ type: 'int', default: 100 })
  agentLimit: number;

  @Column({ type: 'int', default: 1000 })
  leadLimit: number;

  @Column({ type: 'int', default: 10000 })
  callsPerMonth: number;

  @ManyToOne(() => Organization, (org) => org.subscriptions)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  endDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
