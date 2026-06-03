import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('page_views')
export class PageView {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  visitorId: string;

  @Column({ nullable: true })
  sessionId: string;

  @Column()
  pageUrl: string;

  @Column({ nullable: true })
  referrer: string;

  @Column({ type: 'jsonb', nullable: true })
  attribution: any;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  viewedAt: Date;
}
