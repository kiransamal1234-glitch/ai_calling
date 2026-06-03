import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AgentWorkspaceService } from './agent-workspace.service';

@Controller('agent-workspace')
export class AgentWorkspaceController {
  constructor(private readonly agentWorkspaceService: AgentWorkspaceService) {}

  @Get('queue')
  getQueue(@Query('agentId') agentId?: string) {
    return this.agentWorkspaceService.getQueue(agentId);
  }

  @Get('communicated')
  getCommunicated(@Query('agentId') agentId?: string) {
    return this.agentWorkspaceService.getCommunicated(agentId);
  }

  @Post('leads/:id/submit')
  submitLead(@Param('id') id: string, @Body() payload: any) {
    return this.agentWorkspaceService.submitLead(id, payload);
  }
}
