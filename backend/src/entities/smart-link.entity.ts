import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('smart_links')
export class SmartLink {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  slug: string;

  @Column()
  destinationUrl: string;

  @Column({ nullable: true })
  campaignId: string;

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
  ogTitle: string;

  @Column({ nullable: true })
  ogDescription: string;

  @Column({ nullable: true })
  previewImage: string;

  @Column({ type: 'jsonb', nullable: true })
  retargetingPixels: any;

  @Column({ type: 'jsonb', nullable: true })
  abTestDestinations: any;

  @Column({ type: 'jsonb', nullable: true })
  geoRouting: any;

  @Column({ type: 'jsonb', nullable: true })
  deviceRouting: any;

  @Column({ nullable: true })
  expiresAt: Date;

  @Column({ nullable: true })
  password: string;

  @Column({ default: 'active' })
  status: string;

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
