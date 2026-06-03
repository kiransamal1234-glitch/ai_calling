import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('link_clicks')
export class LinkClick {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  smartLinkId: string;

  @Column({ nullable: true })
  campaignId: string;

  @Column({ nullable: true })
  visitorId: string;

  @Column({ nullable: true })
  sessionId: string;

  @Column({ nullable: true })
  source: string;

  @Column({ nullable: true })
  medium: string;

  @Column({ nullable: true })
  referralUrl: string;

  @Column({ nullable: true })
  landingPageUrl: string;

  @Column({ nullable: true })
  deviceType: string;

  @Column({ nullable: true })
  browser: string;

  @Column({ nullable: true })
  operatingSystem: string;

  @Column({ nullable: true })
  country: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  ipAddress: string;

  @Column({ type: 'jsonb', nullable: true })
  utmParameters: any;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  clickedAt: Date;
}
