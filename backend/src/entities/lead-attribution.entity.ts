import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('lead_attributions')
export class LeadAttribution {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  leadId: string;

  @Column({ nullable: true })
  campaignId: string;

  @Column({ nullable: true })
  smartLinkId: string;

  @Column({ nullable: true })
  firstTouchSource: string;

  @Column({ nullable: true })
  lastTouchSource: string;

  @Column({ nullable: true })
  visitorId: string;

  @Column({ nullable: true })
  sessionId: string;

  @Column({ type: 'jsonb', nullable: true })
  journey: any;

  @Column({ type: 'jsonb', nullable: true })
  utmData: any;

  @Column({ type: 'jsonb', nullable: true })
  deviceInfo: any;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;
}
