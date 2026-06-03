import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Lead } from '../../entities/lead.entity';
import { Ticket } from '../../entities/ticket.entity';
import { Agent } from '../../entities/agent.entity';
import { Organization } from '../../entities/organization.entity';
import { CallRecording } from '../../entities/call-recording.entity';
import { AgentWorkspaceController } from './agent-workspace.controller';
import { AgentWorkspaceService } from './agent-workspace.service';

@Module({
  imports: [TypeOrmModule.forFeature([Lead, Ticket, Agent, Organization, CallRecording])],
  controllers: [AgentWorkspaceController],
  providers: [AgentWorkspaceService],
})
export class AgentWorkspaceModule {}
