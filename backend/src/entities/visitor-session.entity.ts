import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('visitor_sessions')
export class VisitorSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  visitorId: string;

  @Column()
  sessionId: string;

  @Column({ nullable: true })
  firstTouchSource: string;

  @Column({ nullable: true })
  lastTouchSource: string;

  @Column({ nullable: true })
  referrer: string;

  @Column({ nullable: true })
  entryPage: string;

  @Column({ nullable: true })
  deviceType: string;

  @Column({ nullable: true })
  browser: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata: any;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
