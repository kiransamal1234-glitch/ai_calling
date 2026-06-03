import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';

@Entity('providers')
export class Provider {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  type: string; // 'calling', 'sms', 'email', 'whatsapp', 'voip'

  @Column({ type: 'jsonb' })
  credentials: any; // encrypted API keys, account IDs, etc.

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'jsonb', nullable: true })
  config: any; // provider-specific configuration

  @Column({ type: 'timestamp', nullable: true })
  lastSyncedAt: Date;

  @ManyToOne(() => Organization)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
