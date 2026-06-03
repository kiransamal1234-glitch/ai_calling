import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('qr_codes')
export class QRCode {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  smartLinkId: string;

  @Column({ nullable: true })
  label: string;

  @Column({ default: 0 })
  scans: number;

  @Column('uuid')
  organizationId: string;

  @CreateDateColumn()
  createdAt: Date;
}
