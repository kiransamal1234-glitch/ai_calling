import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from './user.entity';
import { Agent } from './agent.entity';
import { Lead } from './lead.entity';
import { Ticket } from './ticket.entity';
import { Provider } from './provider.entity';
import { Subscription } from './subscription.entity';

@Entity('organizations')
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  logo: string;

  @Column({ nullable: true })
  website: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => User, (user) => user.organization)
  users: User[];

  @OneToMany(() => Agent, (agent) => agent.organization)
  agents: Agent[];

  @OneToMany(() => Lead, (lead) => lead.organization)
  leads: Lead[];

  @OneToMany(() => Ticket, (ticket) => ticket.organization)
  tickets: Ticket[];

  @OneToMany(() => Provider, (provider) => provider.organization)
  providers: Provider[];

  @OneToMany(() => Subscription, (sub) => sub.organization)
  subscriptions: Subscription[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
