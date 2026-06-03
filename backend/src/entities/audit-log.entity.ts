import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';
import { User } from './user.entity';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  action: string; // 'CREATE', 'UPDATE', 'DELETE', 'LOGIN', etc.

  @Column()
  entityType: string; // 'User', 'Lead', 'Ticket', etc.

  @Column({ nullable: true })
  entityId: string;

  @Column({ type: 'jsonb', nullable: true })
  changes: any; // old values and new values

  @Column({ type: 'jsonb', nullable: true })
  metadata: any; // IP, User Agent, etc.

  @ManyToOne(() => User)
  user: User;

  @Column('uuid', { nullable: true })
  userId: string;

  @ManyToOne(() => Organization)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;
}
