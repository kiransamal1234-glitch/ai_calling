import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';
import { Ticket } from './ticket.entity';

@Entity('call_recordings')
export class CallRecording {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fileName: string;

  @Column()
  recordingUrl: string;

  @Column({ nullable: true })
  transcription: string;

  @Column({ type: 'int', nullable: true })
  duration: number; // in seconds

  @Column({ type: 'float', nullable: true })
  sentiment: number; // 0-1 scale

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({
    default: 'pending',
    enum: ['pending', 'processing', 'completed', 'failed'],
  })
  status: string;

  @ManyToOne(() => Ticket, (ticket) => ticket.callRecordings)
  ticket: Ticket;

  @Column('uuid', { nullable: true })
  ticketId: string;

  @ManyToOne(() => Organization)
  organization: Organization;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
